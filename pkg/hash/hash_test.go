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
	"testing"

	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestMaskingShouldReplaceSensitiveValueByHashing(t *testing.T) {
	nameList := []model.Entry{"Michel", "Marc", "Matthias", "Youen", "Alexis"}
	mask := NewMask(nameList)

	data := "Alexis"
	result, err := mask.Mask(data)
	assert.Equal(t, nil, err, "error should be nil")
	resultBis, err := mask.Mask(data)
	assert.Equal(t, nil, err, "error should be nil")

	assert.Equal(t, result, resultBis, "Should be hashed the same way")
}

func TestFactoryShouldCreateAMask(t *testing.T) {
	for _, tc := range []struct {
		name     string
		hashSeed int64
		want     model.Entry
	}{
		{"legacy without seed", 0, "Benjamin"},
		{"keyed with seed", 42, "Mickael"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			maskingConfig := model.Masking{Mask: model.MaskType{Hash: []model.Entry{"Mickael", "Benjamin", "Michel"}}}
			factoryConfig := model.MaskFactoryConfiguration{Masking: maskingConfig, Seed: 1234, HashSeed: tc.hashSeed}
			config, present, err := Factory(factoryConfig)
			require.NoError(t, err)
			require.True(t, present)
			result, err := config.Mask("1")
			require.NoError(t, err)
			assert.Equal(t, tc.want, result)
		})
	}
}

func TestIndexUsesGlobalAndRecordSeed(t *testing.T) {
	for _, tc := range []struct {
		seed  int64
		field string
		want  int
	}{
		{0, "", 23},
		{42, "", 56},
		{2, "", 32},
		{42, "north", 12},
		{42, "south", 45},
		{2, "north", 45},
		{0, "north", 27},
	} {
		record := model.NewDictionary()
		if tc.field != "" {
			record.Set("region", tc.field)
		}
		got, err := Index("E123456", 64, tc.seed, model.NewSeeder("region", tc.seed), record.Pack())
		require.NoError(t, err)
		assert.Equal(t, tc.want, got)
	}
}

func TestMaskEmptyChoices(t *testing.T) {
	mask := NewMask(nil)
	_, err := mask.Mask("value")
	require.ErrorContains(t, err, "empty list")
}

func TestFactoryShouldNotCreateAMaskFromAnEmptyConfig(t *testing.T) {
	maskingConfig := model.Masking{Mask: model.MaskType{}}
	factoryConfig := model.MaskFactoryConfiguration{Masking: maskingConfig, Seed: 0}
	mask, present, err := Factory(factoryConfig)
	assert.Nil(t, mask, "should be nil")
	assert.False(t, present, "should be false")
	assert.Nil(t, err, "error should be nil")
}
