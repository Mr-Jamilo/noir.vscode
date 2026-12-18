-- Noir palette demo — Lua showcase
-- A tiny module that mirrors the noir.nvim palette table.

local M = {}

M.palette = {
  black = "#000000",
  black2 = "#0f0f0f",
  blue = "#61e2ff",
  pink = "#fc199a",
  red = "#fe4450",
  green = "#72f1b8",
  yellow = "#ffcc00",
  purple = "#af6df9",
  orange = "#ff8b39",
}

local ansi = {
  "#322f47", "#61e2ff", "#b77bf9", "#fc199a",
  "#ffcc00", "#fc199a", "#ff8b39", "#61e2ff",
}

function M.hex_to_rgb(hex)
  assert(type(hex) == "string" and #hex == 7, "expected #rrggbb")
  local r = tonumber(hex:sub(2, 3), 16)
  local g = tonumber(hex:sub(4, 5), 16)
  local b = tonumber(hex:sub(6, 7), 16)
  return r or 0, g or 0, b or 0
end

function M.blend(a, b, amount)
  amount = math.min(math.max(amount or 0.5, 0), 1)
  local ar, ag, ab = M.hex_to_rgb(a)
  local br, bg, bb = M.hex_to_rgb(b)
  local mix = function(x, y) return math.floor(x + (y - x) * amount + 0.5) end
  return string.format("#%02x%02x%02x", mix(ar, br), mix(ag, bg), mix(ab, bb))
end

for i, colour in ipairs(ansi) do
  if colour == M.palette.pink or i % 2 == 0 then
    print(string.format("%2d: %s", i, colour))
  end
end

return M
