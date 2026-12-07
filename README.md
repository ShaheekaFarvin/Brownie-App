# Maison Cacao — Website Setup Guide

Premium chocolate brownie landing page, built from the approved design.

## Folder structure

```
maison-cacao/
├── index.html      ← main page (all sections)
├── css/
│   └── style.css   ← all styling, colors, responsive rules
├── js/
│   └── main.js     ← navbar, mobile menu, review slider, toast messages
├── images/         ← put your real brownie photos here
└── README.md       ← this file
```

## How to open it

1. Unzip the `maison-cacao.zip` file.
2. Double-click `index.html` — it opens in any browser (Chrome, Edge, Firefox, Safari).
3. For online hosting, upload the whole folder to Netlify Drop (netlify.com/drop), GitHub Pages, or any web hosting. Upload the folder as-is, keeping `css/` and `js/` inside.

## Replacing the placeholder images

The brownie photos in the design are represented by colored placeholders right now. To use real photos:

1. Copy your photos into the `images/` folder, e.g.
   - `hero-brownies.jpg` (large, ~1600px wide)
   - `story-brownies.jpg`
   - `classic.jpg`, `double-choco.jpg`, `walnut.jpg`, `red-velvet.jpg`
   - `avatar-1.jpg`, `avatar-2.jpg`, `avatar-3.jpg` (customer photos)
2. In `css/style.css`, find the matching class and add a background image. Example:

```css
.hero-img {
  background-image: url("../images/hero-brownies.jpg");
}
.img-classic {
  background-image: url("../images/classic.jpg");
}
```

## Changing text, prices and links

- **Brand name / taglines / story text** → open `index.html` in Notepad or VS Code and edit the text between the tags.
- **Product names** → the `<h3>` and `<p>` inside each `.product-card`.
- **Reviews** → the `.review-card` blocks.
- **Colors** → the variables at the top of `css/style.css` (`--caramel`, `--bg-dark`, etc.).
- **Order buttons** → currently show a demo message. Connect them to your ordering page or WhatsApp link by replacing the `href="#order"` links.
- **Newsletter** → currently a demo. Connect the form to Mailchimp, Google Forms, or your email tool using its embed code.
- **Social links** → replace the `href="#"` in the footer with your real Instagram, Facebook, TikTok and YouTube URLs.
- **Copyright year** → update "2026" in the footer.

## Fonts

The page loads Playfair Display, Dancing Script and Poppins from Google Fonts, so an internet connection is needed the first time it opens.

## Browser support

Works on latest Chrome, Edge, Firefox, Safari and mobile browsers. Layout adapts to tablet and phone screens.
