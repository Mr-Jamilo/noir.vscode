//! Noir palette demo — Rust showcase.

use std::collections::HashMap;
use std::fmt::{self, Display, Formatter};

/// A named colour in the Noir palette.
#[derive(Debug, Clone, PartialEq)]
pub struct Colour<'a> {
    pub name: &'a str,
    pub hex: u32,
    pub alpha: f32,
}

pub trait Blend {
    type Output;
    fn blend(&self, other: &Self, amount: f32) -> Self::Output;
}

impl<'a> Display for Colour<'a> {
    fn fmt(&self, f: &mut Formatter<'_>) -> fmt::Result {
        write!(f, "{} (#{:06x} @ {:.2})", self.name, self.hex, self.alpha)
    }
}

impl<'a> Blend for Colour<'a> {
    type Output = u32;

    fn blend(&self, other: &Self, amount: f32) -> Self::Output {
        let t = amount.clamp(0.0, 1.0);
        let mix = |a: u32, b: u32| -> u32 {
            (((a as f32) * (1.0 - t)) + ((b as f32) * t)).round() as u32
        };
        (mix((self.hex >> 16) & 0xff, (other.hex >> 16) & 0xff) << 16)
            | (mix((self.hex >> 8) & 0xff, (other.hex >> 8) & 0xff) << 8)
            | mix(self.hex & 0xff, other.hex & 0xff)
    }
}

macro_rules! swatch {
    ($name:literal, $hex:expr) => {
        Colour { name: $name, hex: $hex, alpha: 1.0 }
    };
}

pub fn palette() -> HashMap<&'static str, u32> {
    let mut map = HashMap::new();
    map.insert("cyan", 0x61e2ff);
    map.insert("pink", 0xfc199a);
    map.insert("violet", 0xb77bf9);
    map.insert("yellow", 0xffcc00);
    map
}

fn main() {
    let base = swatch!("cyan", 0x61e2ff);
    let accent = Colour { name: "pink", hex: 0xfc199a, alpha: 0.8 };
    let count = palette().len();
    match count {
        0 => eprintln!("empty palette"),
        1..=3 => println!("small palette: {count} entries"),
        _ => println!("{base} -> #{:06x}", base.blend(&accent, 0.65)),
    }
}
