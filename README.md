# Elvixaa

Premium fashion jewellery boutique for **Elvixaa**, a brand by Thunder Edge Technologies.

This storefront lists the full Elvixaa catalog — necklace sets, earrings, Korean edits, bangles and rings — and links the house brand page on [Myntra](https://www.myntra.com/elvixaa?rawQuery=elvixaa).

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Catalog

Product names, prices, images and SKUs are synced from the official Elvixaa store (`elvixaa.com`). Refresh with:

```bash
npm run sync:catalog
```

The sync script also attempts Myntra’s Elvixaa search. Myntra often blocks datacenter traffic, so marketplace extras are merged only when that request succeeds.

## Stack

- Vite + React + TypeScript
- Client-side cart, wishlist and demo checkout (localStorage)
