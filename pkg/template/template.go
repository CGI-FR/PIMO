package template

import (
	"strings"
	"text/template"
	"unicode"

	"github.com/Masterminds/sprig/v3"
	"golang.org/x/text/runes"
	"golang.org/x/text/transform"
	"golang.org/x/text/unicode/norm"
)

//nolint:checknoglobals
var seededFuncs = map[string]interface{}{}

func InjectSeededFuncGenerator(name string, f interface{}) {
	seededFuncs[name] = f
}

type recordSeededFunc func(int64, string) interface{}

func InjectRecordSeededFuncGenerator(name string, f func(int64, string) interface{}) {
	seededFuncs[name] = recordSeededFunc(f)
}

// Engine is a template engine
type Engine struct {
	*template.Template
	Seed        int64
	SeedField   string
	recordFuncs map[string]recordSeededFunc
}

// WithSeed binds record-specific functions without changing the parsed template
// or resetting stateful functions such as MaskSequence.
func (e *Engine) WithSeed(seed int64) (*template.Template, error) {
	t, err := e.Clone()
	if err != nil {
		return nil, err
	}
	funcs := template.FuncMap{}
	for name, f := range e.recordFuncs {
		funcs[name] = f(seed, "")
	}
	return t.Funcs(funcs), nil
}

// rmAcc removes accents from string
// Function derived from: http://blog.golang.org/normalization
func rmAcc(s string) string {
	t := transform.Chain(norm.NFD, runes.Remove(runes.In(unicode.Mn)), norm.NFC)
	result, _, _ := transform.String(t, s)
	return result
}

// NewEngine create a template Engine
func NewEngine(text string, funcMap template.FuncMap, seed int64, seedField string) (*Engine, error) {
	funcMap["ToUpper"] = strings.ToUpper
	funcMap["ToLower"] = strings.ToLower
	funcMap["NoAccent"] = rmAcc

	engine := &Engine{Seed: seed}
	for k, v := range seededFuncs {
		switch f := v.(type) {
		case func(int64, string) interface{}:
			funcMap[k] = f(seed, seedField)
		case recordSeededFunc:
			funcMap[k] = f(seed, seedField)
			// A referenced function's name must occur in the template source.
			if seedField != "" && strings.Contains(text, k) {
				engine.SeedField = seedField
				if engine.recordFuncs == nil {
					engine.recordFuncs = map[string]recordSeededFunc{}
				}
				engine.recordFuncs[k] = f
			}
		}
	}

	temp, err := template.New("template").Funcs(sprig.TxtFuncMap()).Funcs(funcMap).Parse(text)
	engine.Template = temp
	return engine, err
}
