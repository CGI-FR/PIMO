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

package jsonline

import (
	"bytes"
	"encoding/json"
	"testing"

	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/stretchr/testify/assert"
)

// Regression for https://github.com/CGI-FR/PIMO/issues/464
func TestSourcePreservesIntegersBeyondFloat53(t *testing.T) {
	line := []byte("{\"o\":{\"big\":9007199254740993},\"a\":[9007199254740993],\"small\":42}")
	pipeline := model.NewPipeline(NewSource(bytes.NewReader(line)))
	var result []model.Entry
	err := pipeline.AddSink(model.NewSinkToSlice(&result)).Run()
	assert.NoError(t, err)
	assert.Len(t, result, 1)

	out, err := json.Marshal(result[0])
	assert.NoError(t, err)
	assert.JSONEq(t, "{\"o\":{\"big\":9007199254740993},\"a\":[9007199254740993],\"small\":42}", string(out))

	dict := result[0].(model.Dictionary)
	big := dict.Get("o").(model.Dictionary).Get("big")
	assert.Equal(t, json.Number("9007199254740993"), big)
	assert.Equal(t, float64(42), dict.Get("small"))
}
