// Copyright (C) 2021 CGI France
//
// This file is part of PIMO.
//
// PIMO is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// PIMO is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with PIMO.  If not, see <http://www.gnu.org/licenses/>.

package hash

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/binary"
	"fmt"
	"hash/fnv"

	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/cgi-fr/pimo/pkg/uri"
	"github.com/rs/zerolog/log"
)

// MaskEngine is a list of masking value for hash masking
type MaskEngine struct {
	List   []model.Entry
	seed   int64
	seeder model.Seeder
}

// NewMask creates a hash mask with seed zero.
func NewMask(list []model.Entry) MaskEngine {
	return MaskEngine{List: model.CleanTypes(list).([]model.Entry)}
}

// Index selects a reproducible position using the global or record-specific seed as the key.
// Without a seed (0), it keeps the unkeyed FNV-1a selection of PIMO 1.x.
func Index(value model.Entry, size int, seed int64, seeder model.Seeder, context ...model.Dictionary) (int, error) {
	if size <= 0 {
		return 0, fmt.Errorf("cannot hash into an empty list")
	}
	if seeder != nil && len(context) > 0 {
		local, ok, err := seeder(context[0])
		if err != nil {
			return 0, err
		}
		if ok {
			seed = local
		}
	}
	data := []byte(fmt.Sprint(value))
	if seed == 0 {
		h := fnv.New32a()
		h.Write(data)
		return int(uint64(h.Sum32()) % uint64(size)), nil //nolint:gosec // The index is less than size.
	}
	key := binary.LittleEndian.AppendUint64(nil, uint64(seed)) //nolint:gosec // Preserve all seed bits.
	mac := hmac.New(sha256.New, key)
	mac.Write(data)
	return int(binary.LittleEndian.Uint64(mac.Sum(nil)) % uint64(size)), nil //nolint:gosec // The index is less than size.
}

// Mask choose a mask value by hash
func (hm MaskEngine) Mask(e model.Entry, context ...model.Dictionary) (model.Entry, error) {
	log.Info().Msg("Mask hash")
	if e == nil {
		return e, nil
	}
	index, err := Index(e, len(hm.List), hm.seed, hm.seeder, context...)
	if err != nil {
		return nil, err
	}
	return hm.List[index], nil
}

// Create a mask from a configuration
func Factory(conf model.MaskFactoryConfiguration) (model.MaskEngine, bool, error) {
	if len(conf.Masking.Mask.Hash) != 0 && len(conf.Masking.Mask.HashInURI) != 0 {
		return nil, false, fmt.Errorf("2 different hash choices")
	}
	choices := conf.Masking.Mask.Hash
	if len(conf.Masking.Mask.HashInURI) != 0 {
		list, err := uri.Read(conf.Masking.Mask.HashInURI)
		if err != nil {
			return nil, true, err
		}
		choices = list.Collect()
	} else if len(choices) == 0 {
		return nil, false, nil
	}
	return MaskEngine{List: choices, seed: conf.HashSeed, seeder: model.NewSeeder(conf.Masking.Seed.Field, conf.HashSeed)}, true, nil
}

func Func(seed int64, seedField string) interface{} {
	return func(choices_ []interface{}, input model.Entry) (model.Entry, error) {
		choices := make([]model.Entry, len(choices_))
		for i, c := range choices_ {
			choices[i] = c
		}
		mask := NewMask(choices)
		mask.seed = seed
		return mask.Mask(input)
	}
}

func FuncInUri(seed int64, seedField string) interface{} {
	return func(uristr string, input model.Entry) (model.Entry, error) {
		log.Warn().Msg("Using MaskHashInUri from a template can cause performance issues")
		list, err := uri.Read(uristr)
		if err != nil {
			return nil, err
		}
		mask := NewMask(list.Collect())
		mask.seed = seed
		return mask.Mask(input)
	}
}
