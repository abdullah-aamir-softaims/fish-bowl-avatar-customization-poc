# Accessory PNGs

Drop your pre-sliced transparent PNGs into the slot subfolders.

## Filenames expected by `src/config/avatarConfig.ts`

```
hat/
  tophat.png
  crown.png
  beanie.png
glasses/
  round.png
  sunglasses.png
  heart.png
earrings/
  hoops.png
  bow.png
hair/
  mohawk.png
  curly.png
```

You can add/remove options by editing `ACCESSORIES` in `src/config/avatarConfig.ts`.

## Per-slot pivot guidance (keeps anchor config simple)

- **Hat** — brim line ~70% down the canvas, horizontally centered.
- **Glasses** — bridge centered (both x and y).
- **Earrings** — one PNG containing both earrings; midpoint between them at canvas center.
- **Hair** — hairline at bottom-center; hair extends upward.

Recommended canvas: 256×256 transparent PNG. Consistent canvas + pivot per slot means one anchor entry per fish/slot covers every option in that slot.
