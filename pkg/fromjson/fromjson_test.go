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

package fromjson

import (
	"encoding/json"
	"testing"

	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/stretchr/testify/assert"
)

// Regression for https://github.com/CGI-FR/PIMO/issues/464
func TestFromJSONPreservesIntegersBeyondFloat53(t *testing.T) {
	mask := NewMask("payload")
	data := model.NewDictionary().With("payload", "{\"big\":9007199254740993,\"small\":42}")
	out, err := mask.MaskContext(data, "payload", data.Pack())
	assert.NoError(t, err)

	payload := out.Get("payload").(model.Dictionary)
	assert.Equal(t, json.Number("9007199254740993"), payload.Get("big"))
	assert.Equal(t, float64(42), payload.Get("small"))

	encoded, err := json.Marshal(payload)
	assert.NoError(t, err)
	assert.JSONEq(t, "{\"big\":9007199254740993,\"small\":42}", string(encoded))
}
