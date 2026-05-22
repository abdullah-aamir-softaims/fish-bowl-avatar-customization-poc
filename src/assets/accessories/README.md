# Accessory PNGs

Drop your pre-sliced transparent PNGs into the slot subfolders.

Slots are grouped into **face-part categories** (see `FACE_PART_SLOTS` in
`src/config/avatarConfig.ts`) for the picker UI:

- **Head** — `hat`, `hair`
- **Eyes** — `glasses`
- **Neck** — `bowtie`

## Filenames expected by `src/config/avatarConfig.ts`

```
hat/        (Head)
  tophat.png
  crown.png
  beanie.png
hair/       (Head)
  mohawk.png
  curly.png
glasses/    (Eyes)
  round.png
  sunglasses.png
  heart.png
bowtie/     (Neck)
  bow.png
```

You can add/remove options by editing `ACCESSORIES` in `src/config/avatarConfig.ts`.

## Per-face-part pivot guidance (keeps anchor config simple)

Accessories are anchored **per face part** (see `anchors` in `avatarConfig.ts`), so
every slot in a category shares one anchor — e.g. `hat` and `hair` both use the
**Head** anchor. Keep a consistent pivot across the slots in a category so the shared
anchor lands them all in the right place.

- **Head** (`hat`, `hair`) — pivot at the crown/hairline, horizontally centered; art extends upward.
- **Eyes** (`glasses`) — bridge centered (both x and y).
- **Neck** (`bowtie`) — knot centered (both x and y).

Recommended canvas: 256×256 transparent PNG. Consistent canvas + pivot per category
means one anchor entry per fish/face-part covers every option in that category. Stacking
order stays per slot (`SLOT_Z`), so the hat still layers above the hair.
