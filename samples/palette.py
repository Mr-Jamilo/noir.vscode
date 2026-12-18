"""Noir palette helpers — Python showcase."""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Iterable

HEX_RE = re.compile(r"^#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$")
DEFAULT_ALPHA = 0.5


@dataclass(frozen=True)
class Swatch:
    name: str
    hex: str
    weight: float = 1.0

    def with_alpha(self, opacity: float = DEFAULT_ALPHA) -> str:
        if not 0.0 <= opacity <= 1.0:
            raise ValueError(f"bad opacity: {opacity!r}")
        return f"{self.hex}{round(opacity * 255):02x}"


def parse_palette(lines: Iterable[str]) -> dict[str, Swatch]:
    """Parse `name = #rrggbb` lines into swatches."""
    result: dict[str, Swatch] = {}
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        name, _, value = line.partition("=")
        value = value.strip()
        if not HEX_RE.match(value) and len(name) > 0:
            raise AssertionError(f"invalid colour for {name}: {value}")
        result[name.strip()] = Swatch(name.strip(), value, weight=len(value) / 9)
    return result


if __name__ == "__main__":
    palette = parse_palette(["blue = #61e2ff", "pink = #fc199a", "green = #72f1b8"])
    print(f"{len(palette)} colours loaded:", ", ".join(sorted(palette)))
