# Speeds and Feeds Calculator welcome site

This repository contains the standalone installation page at `https://speedfeedcalc.pro/welcome/`. The root redirects there for now. GitHub Pages serves the `docs` directory from `main`. See [the publishing guide](PUBLISHING.md) for the account and DNS setup.

## Preview

From the repository root, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory docs`. Visit [the local page](http://127.0.0.1:4173/welcome/). Without a matching extension it shows both screenshots and conditional instructions. To check toolbar status, install the developer build prepared for that origin. Its first visit pairs the page with the installed extension. Stop the local server with Ctrl+C.

Run `node --test tests/welcome.test.mjs` with Node.js 22. The tests use built-in modules. The site itself has no runtime dependencies, tracking scripts or external image requests.

## Developer and store installs

Each installation opens the same page with its own extension ID in a URL fragment. The fragment stays in the browser. The page removes it from the visible URL, remembers the current pairing in tab history, and retains only a successfully contacted extension ID for direct visits. Opening another edition does not switch an existing tab to a different calculator. For a profile with no known ID, the page displays the conditional guide.

The one supported request is `speeds-and-feeds:toolbar:v1`. Its response contains only the boolean `isOnToolbar`. The page never stores that value. A positive response shows only the toolbar instruction. An initial negative response is checked again after one second in case Chrome pins automatically. Visible tabs check for changes and refresh on focus. A failed or delayed response falls back to the conditional guide.

The future store build must explicitly allow the HTTPS site, respond to the same request and open this page with its own ID on fresh installs only. No fixed store ID is needed in the site code. The extension and store package are maintained separately.
