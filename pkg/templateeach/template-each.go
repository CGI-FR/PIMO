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

package templateeach

import (
	"bytes"
	tmpl "text/template"

	"github.com/cgi-fr/pimo/pkg/model"
	"github.com/cgi-fr/pimo/pkg/template"
	"github.com/rs/zerolog/log"
)

// MaskEngine is to mask a value thanks to a template
type MaskEngine struct {
	template  *template.Engine
	itemName  string
	indexName string
}

// NewMask create a MaskEngine
func NewMask(text string, itemName string, indexName string, funcMap tmpl.FuncMap) (MaskEngine, error) {
	return newMask(text, itemName, indexName, funcMap, 0, 0, "")
}

func newMask(text, itemName, indexName string, funcMap tmpl.FuncMap, seed, hashSeed int64, seedField string) (MaskEngine, error) {
	temp, err := template.NewEngine(text, funcMap, seed, hashSeed, seedField)
	if len(itemName) == 0 {
		itemName = "it"
	}
	return MaskEngine{temp, itemName, indexName}, err
}

// Mask masks a value with a template
func (tmpl MaskEngine) MaskContext(context model.Dictionary, key string, contexts ...model.Dictionary) (model.Dictionary, error) {
	log.Info().Msg("Mask template-each")
	log.Trace().Interface("input", context).Str("key", key).Interface("contexts", contexts).Msg("Enter MaskContext")

	copy := model.CopyDictionary(context)

	var tmplctx map[string]model.Entry
	if dict, ok := contexts[0].TryUnpackAsDict(); ok {
		tmplctx = dict.Unordered()
	} else {
		tmplctx = contexts[0].Unordered()
	}

	value, ok := copy.GetValue(key)
	if ok {
		switch typedVal := model.CleanTypes(value).(type) {
		case []model.Entry:
			result := []model.Entry{}
			t, err := contexts[0].BindTemplate(tmpl.template)
			if err != nil {
				return copy, err
			}

			for idx, item := range typedVal {
				tmplctx[tmpl.itemName] = item
				if len(tmpl.indexName) > 0 {
					tmplctx[tmpl.indexName] = idx + 1
				}

				var output bytes.Buffer
				if err := t.Execute(&output, tmplctx); err != nil {
					return copy, err
				}

				result = append(result, output.String())
			}

			copy.Set(key, result)
		default:
			log.Debug().Str("key", key).Msg("Mask template-each - value is not an array, ignored masking")
		}
	} else {
		log.Debug().Str("key", key).Msg("Mask template-each - key is not present in context, ignored masking")
	}

	log.Trace().Interface("output", copy).Str("key", key).Msg("Exit MaskContext")

	return copy, nil
}

// Factory create a mask from a yaml config
func Factory(conf model.MaskFactoryConfiguration) (model.MaskContextEngine, bool, error) {
	if len(conf.Masking.Mask.TemplateEach.Template) != 0 {
		settings := conf.Masking.Mask.TemplateEach
		mask, err := newMask(settings.Template, settings.Item, settings.Index, conf.Functions, conf.Seed, conf.HashSeed, conf.Masking.Seed.Field)
		if err != nil {
			return nil, false, err
		}
		return mask, true, nil
	}
	return nil, false, nil
}
