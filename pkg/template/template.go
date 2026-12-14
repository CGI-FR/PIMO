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

// InjectRecordSeededFuncGenerator registers a hash function, which receives the hash seed and is rebound for each record with seed.field.
func InjectRecordSeededFuncGenerator(name string, f func(int64, string) interface{}) {
	seededFuncs[name] = recordSeededFunc(f)
}

// Engine is a template engine
type Engine struct {
	*template.Template
	HashSeed    int64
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

// NewEngine create a template Engine; hashSeed is the configured seed used by hash functions (0 when not configured)
func NewEngine(text string, funcMap template.FuncMap, seed, hashSeed int64, seedField string) (*Engine, error) {
	funcMap["ToUpper"] = strings.ToUpper
	funcMap["ToLower"] = strings.ToLower
	funcMap["NoAccent"] = rmAcc

	engine := &Engine{HashSeed: hashSeed}
	for k, v := range seededFuncs {
		switch f := v.(type) {
		case func(int64, string) interface{}:
			funcMap[k] = f(seed, seedField)
		case func(int64, int64, string) interface{}:
			// functions building nested templates also need the hash seed
			funcMap[k] = f(seed, hashSeed, seedField)
		case recordSeededFunc:
			funcMap[k] = f(hashSeed, seedField)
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
