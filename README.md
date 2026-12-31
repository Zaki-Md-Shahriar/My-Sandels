# BeachStep one-page website

A responsive, single-page sandal catalogue for BeachStep, Cox's Bazar.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser. Internet is needed for Google Fonts and the two remote beach background photos.
3. Product photos are local files and can be added in the `images` folder.

## Add your real sandal products
Open `script.js` and edit the `products` array. Each product has:
- `name`: product name
- `category`: `Men`, `Women`, or `Unisex`
- `price`: price in BDT as a number
- `size`: available size range
- `description`: short product description
- `image`: image filename, for example `mens-black-sandal.jpg`
- `tag`: short product label

Copy your product photos into the `images` folder and set each matching `image` value. Example:
`image: "mens-black-sandal.jpg"`

To add more products, copy one product object and give it a new unique `id`.

## Contact number
The call links currently use `+8801713111222`. Update `phoneNumber` in `script.js` and the `tel:` links in `index.html` if the number changes.

## Notes
- No backend, database, customer form, or data collection is included.
- Product details are static and maintained in `script.js`.
- Sample product names, prices, sizes and descriptions are placeholders. Replace them with verified shop information before publishing.
- The hero and feature-section beach photos currently load from Unsplash. Replace their CSS background URLs with licensed photos you have permission to use if preferred.
