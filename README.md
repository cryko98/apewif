# Ape Wif Hat ($APEWIF)

Static one-page website for the Solana meme coin **Ape Wif Hat**, launched on pump.fun.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page (nav, hero, story, tokenomics, how-to-buy, roadmap, FAQ, footer) |
| `styles.css` | All styling, responsive + reduced-motion support |
| `script.js` | Config block, copy-to-clipboard, mobile menu, scroll reveal, FAQ accordion |
| `logo.png` | Logo / hero image / OG image |
| `favicon.svg` | Favicon (ape wif hat, drawn as SVG so it stays sharp at 16px) |

## Updating the links

Everything editable lives in the `CONFIG` block at the top of `script.js`:

```js
const CONFIG = {
  contract: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  telegram: "",
  pumpfun: ""
};
```

- `contract` — the real mint address. It fills the hero box, the footer and the copy button.
- `telegram` — the invite link, e.g. `https://t.me/apewifhat`. While it is empty, every Telegram button shows a "opening soon" toast instead of leading nowhere.
- `pumpfun` — optional. If left empty the pump.fun link is built automatically as `https://pump.fun/coin/<contract>`.

No build step, no dependencies. Open `index.html` locally or deploy as-is.

## Deploy on Vercel

Import the repository on [vercel.com/new](https://vercel.com/new). Framework preset: **Other**, build command: none, output directory: `/`. Vercel serves the static files directly.
