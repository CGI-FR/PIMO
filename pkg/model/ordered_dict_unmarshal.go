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

package model

import (
	"bytes"
	"encoding/json"
	"fmt"
)

// UnmarshalJSON decodes JSON into a Dictionary while preserving key order
// and exact numeric literals (via json.Decoder.UseNumber).
func (d *Dictionary) UnmarshalJSON(b []byte) error {
	dec := json.NewDecoder(bytes.NewReader(b))
	dec.UseNumber()
	val, err := decodeJSONValue(dec)
	if err != nil {
		return err
	}
	dict, ok := val.(Dictionary)
	if !ok {
		return fmt.Errorf("JSON root must be an object, got %T", val)
	}
	*d = dict
	return nil
}

func decodeJSONValue(dec *json.Decoder) (interface{}, error) {
	tok, err := dec.Token()
	if err != nil {
		return nil, err
	}
	switch v := tok.(type) {
	case json.Delim:
		switch v {
		case '{':
			return decodeJSONObject(dec)
		case '[':
			return decodeJSONArray(dec)
		default:
			return nil, fmt.Errorf("unexpected delimiter %v", v)
		}
	case json.Number, string, bool:
		return v, nil
	case nil:
		return nil, nil
	default:
		return v, nil
	}
}

func decodeJSONObject(dec *json.Decoder) (Dictionary, error) {
	dict := NewDictionary()
	for dec.More() {
		keyTok, err := dec.Token()
		if err != nil {
			return dict, err
		}
		key, ok := keyTok.(string)
		if !ok {
			return dict, fmt.Errorf("expected object key, got %T", keyTok)
		}
		val, err := decodeJSONValue(dec)
		if err != nil {
			return dict, err
		}
		dict.Set(key, val)
	}
	// consume closing '}'
	tok, err := dec.Token()
	if err != nil {
		return dict, err
	}
	if delim, ok := tok.(json.Delim); !ok || delim != '}' {
		return dict, fmt.Errorf("expected }}, got %v", tok)
	}
	return dict, nil
}

func decodeJSONArray(dec *json.Decoder) ([]Entry, error) {
	out := make([]Entry, 0)
	for dec.More() {
		val, err := decodeJSONValue(dec)
		if err != nil {
			return out, err
		}
		out = append(out, val)
	}
	tok, err := dec.Token()
	if err != nil {
		return out, err
	}
	if delim, ok := tok.(json.Delim); !ok || delim != ']' {
		return out, fmt.Errorf("expected ], got %v", tok)
	}
	return out, nil
}
