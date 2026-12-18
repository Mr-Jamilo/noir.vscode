// Noir palette demo — Go showcase.
package main

import (
	"fmt"
	"strings"
)

type Colour struct {
	Name  string
	Hex   uint32
	Alpha float64
}

type Blender interface {
	Blend(other Colour, amount float64) Colour
}

const DefaultAlpha = 0.75

func (c Colour) String() string {
	return fmt.Sprintf("%s (#%06x @ %.2f)", c.Name, c.Hex, c.Alpha)
}

func (c Colour) Blend(other Colour, amount float64) Colour {
	mix := func(a, b uint32) uint32 {
		return uint32(float64(a)*(1-amount) + float64(b)*amount + 0.5)
	}
	return Colour{
		Name:  c.Name + "+" + other.Name,
		Hex:   mix(c.Hex>>16, other.Hex>>16)<<16 | mix(c.Hex>>8, other.Hex>>8)<<8 | mix(c.Hex, other.Hex),
		Alpha: c.Alpha,
	}
}

func main() {
	colours := map[string]Colour{
		"cyan":   {Name: "cyan", Hex: 0x61e2ff, Alpha: 1},
		"pink":   {Name: "pink", Hex: 0xfc199a, Alpha: DefaultAlpha},
		"violet": {Name: "violet", Hex: 0xb77bf9, Alpha: DefaultAlpha},
	}

	var names []string
	for name, colour := range colours {
		if strings.HasPrefix(colour.Name, "p") {
			fmt.Println("warm:", colour)
		}
		names = append(names, name)
	}
	fmt.Printf("%d colours: %v\n", len(names), names)
}
