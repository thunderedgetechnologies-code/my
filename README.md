# BSIV Nursery and Farms

Static HTML, CSS, and JavaScript clone of the BSIV Nursery and Farms website (Dindigul, Tamil Nadu).

The original Readdy preview is rebuilt as a multi-page site with the same logo, plant photography, copy, and layout.

## Pages

- `index.html` — home, hero slider, products, why choose us, prices
- `about.html` — about, specialties, call to action
- `products.html` — catalog, filters, and product details
- `contact.html` — contact details, form, and map
- `get-quote.html` — quote request form

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080

## Notes

- Logo is stored at `assets/images/logo.png` (same artwork as the original).
- Product and hero images use the original Readdy image URLs so the visual content matches.
- Contact and quote forms submit to the original form endpoints and fall back to a local success message if the request is blocked.
