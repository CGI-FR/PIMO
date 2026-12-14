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

package hashcsv

import (
	"bytes"
	"fmt"
	"strconv"
	"strings"
	"text/template"
	"unicode/utf8"

	"github.com/cgi-fr/pimo/pkg/hash"
	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/cgi-fr/pimo/pkg/sha3"
	"github.com/cgi-fr/pimo/pkg/uri"
	"github.com/rs/zerolog/log"
)

// MaskEngine selects a CSV row by hashing the input.
type MaskEngine struct {
	hashSeed        int64
	hashSeeder      model.Seeder
	template        *template.Template
	header          bool
	sep             rune
	comment         rune
	fieldsPerRecord int
	trimSpaces      bool
	identifierField string
	identifierGen   sha3.MaskEngine
}

// NewMask creates a hashInCSV mask; the row selection uses hashSeed, the identifier uses seed.
func NewMask(conf model.ChoiceInCSVType, seed int64, seeder model.Seeder, hashSeed int64, hashSeeder model.Seeder) (MaskEngine, error) {
	template, err := template.New("template-randomInCsv").Parse(conf.URI)
	if err != nil {
		return MaskEngine{}, err
	}
	sep := ','
	if len(conf.Separator) > 0 {
		sep, _ = utf8.DecodeRune([]byte(conf.Separator))
	}
	var comment rune
	if len(conf.Comment) > 0 {
		comment, _ = utf8.DecodeRune([]byte(conf.Comment))
	}
	genIdentifier, err := sha3.NewMask(conf.Identifier.Length, conf.Identifier.Resistance, conf.Identifier.Domain, conf.Identifier.MaxStrLen, seed, seeder)
	return MaskEngine{
		hashSeed:        hashSeed,
		hashSeeder:      hashSeeder,
		template:        template,
		header:          conf.Header,
		sep:             sep,
		comment:         comment,
		fieldsPerRecord: conf.FieldsPerRecord,
		trimSpaces:      conf.TrimSpace,
		identifierField: conf.Identifier.Field,
		identifierGen:   genIdentifier,
	}, err
}

// Mask chooses a data row, excluding the header when present.
func (mrl MaskEngine) Mask(e model.Entry, context ...model.Dictionary) (model.Entry, error) {
	log.Info().Msg("Mask hashInCSV")

	var output bytes.Buffer
	var tmplContext any
	if len(context) == 0 {
		tmplContext = nil
	} else {
		tmplContext = context[0].UnpackUnordered()
	}

	if err := mrl.template.Execute(&output, tmplContext); err != nil {
		return nil, err
	}
	filename := output.String()

	records, err := uri.ReadCsv(filename, mrl.sep, mrl.comment, mrl.fieldsPerRecord, mrl.trimSpaces)
	if err != nil {
		return nil, err
	}

	start := 0
	if mrl.header {
		start = 1
	}
	if records.Len() <= start {
		log.Warn().Msg("empty CSV ressource")
		return nil, fmt.Errorf("cannot mask with hashInCSV from empty CSV")
	}
	index, err := hash.Index(e, records.Len()-start, mrl.hashSeed, mrl.hashSeeder, context...)
	if err != nil {
		return nil, err
	}
	record := records.Get(start + index)
	obj := model.NewDictionary()
	if mrl.header {
		headers := records.Get(0)
		for i, header := range headers {
			if mrl.trimSpaces {
				obj.Set(strings.TrimSpace(header), strings.TrimSpace(record[i]))
			} else {
				obj.Set(header, record[i])
			}
		}
	} else {
		for i, value := range record {
			if mrl.trimSpaces {
				obj.Set(strconv.Itoa(i), strings.TrimSpace(value))
			} else {
				obj.Set(strconv.Itoa(i), value)
			}
		}
	}
	return mrl.GenIdentifierIfNeeded(obj, e, context...)
}

func (mrl MaskEngine) GenIdentifierIfNeeded(obj model.Dictionary, e model.Entry, context ...model.Dictionary) (model.Entry, error) {
	if len(mrl.identifierField) > 0 {
		result, err := mrl.identifierGen.Mask(e, context...)
		if err != nil {
			return obj, err
		}
		obj.Set(mrl.identifierField, result)
	}
	return obj, nil
}

// Factory create a mask from a yaml config
func Factory(conf model.MaskFactoryConfiguration) (model.MaskEngine, bool, error) {
	if len(conf.Masking.Mask.HashInCSV.URI) != 0 {
		seeder := model.NewSeeder(conf.Masking.Seed.Field, conf.Seed)
		hashSeeder := model.NewSeeder(conf.Masking.Seed.Field, conf.HashSeed)
		mask, err := NewMask(conf.Masking.Mask.HashInCSV, conf.Seed, seeder, conf.HashSeed, hashSeeder)
		return mask, true, err
	}
	return nil, false, nil
}

func Func(seed int64, seedField string) interface{} {
	return func(uri string, header bool, sep string, comment string, fieldsPerRecord int, trimSpaces bool) (model.Entry, error) {
		mask, err := NewMask(model.ChoiceInCSVType{URI: uri, Header: header, Separator: sep, Comment: comment, FieldsPerRecord: fieldsPerRecord, TrimSpace: trimSpaces}, seed, nil, seed, nil)
		if err != nil {
			return "", err
		}
		return mask.Mask(nil)
	}
}
