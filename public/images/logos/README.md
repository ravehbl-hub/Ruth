# Company logos

Drop each company's official logo file in this folder using the exact filename below. The logo bar
picks it up automatically — no code change needed. Until a file exists, that company renders as a
text wordmark instead (see `src/sections/Companies.tsx`).

| File                     | Company                 |
| ------------------------ | ----------------------- |
| `iai.svg`                | IAI                     |
| `ey.svg`                 | EY                      |
| `dan-accadia-hotel.svg`  | Dan Accadia Hotel       |
| `sodastream.svg`         | SodaStream International|
| `el-al.svg`              | EL AL                   |
| `solel-boneh.svg`        | Solel Boneh             |
| `ups.svg`                | UPS                     |
| `israel-railways.svg`    | Israel Railways         |

To change a filename or add a company, edit `COMPANIES` in `src/lib/constants.ts`.

## Guidelines

- **Use the official asset** from each company's brand/press kit. Don't redraw or approximate a
  logo — these are third-party trademarks and an inexact copy misrepresents the mark.
- **SVG preferred** (sharp at any size). `.webp` or `.png` also work — update the extension in
  `COMPANIES` to match. Aim for ~200px+ wide raster art so it stays crisp; the bar caps display
  height at 48px.
- **Transparent background**, since the bar sits on the `cloud` (`#F4F1EA`) background.
- Logos render greyscale at 70% opacity and go full colour on hover; dark or single-colour marks
  read best.
- **Permission matters.** Showing a company's logo as a client implies a relationship. Confirm
  Ruth is authorised to display each one — some brands require written sign-off for client lists.
