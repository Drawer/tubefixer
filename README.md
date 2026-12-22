<div align="center">

<img src="public/images/tubefixer-128.png" width="96" height="96" alt="Tubefixer icon">

# Tubefixer

**Your YouTube, your grid.**<br>
Decide how many videos fit on a row, hide what you don't want and get normal-sized thumbnails back.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/helmpegbghdhgmhmeadlffgdophdoclc?label=Chrome%20Web%20Store&color=6366f1)](https://chromewebstore.google.com/detail/tubefixer-layout-grid-for/helmpegbghdhgmhmeadlffgdophdoclc)
[![Latest release](https://img.shields.io/github/v/release/Drawer/tubefixer?color=6366f1)](https://github.com/Drawer/tubefixer/releases/latest)
[![MIT License](https://img.shields.io/badge/license-MIT-6366f1)](./LICENSE)

[**Install for Chrome, Edge and Brave**](https://chromewebstore.google.com/detail/tubefixer-layout-grid-for/helmpegbghdhgmhmeadlffgdophdoclc)
&nbsp;·&nbsp; [Report a bug](https://github.com/Drawer/tubefixer/issues)
&nbsp;·&nbsp; [Changelog](./CHANGELOG.md)

</div>

![YouTube home page with Tubefixer](docs/store/screenshots/2-home-after.png)

## What it does

| Page | You control |
| :--- | :--- |
| **Home** | Videos, posts and Shorts per row · hide Shorts · hide channel pictures · show full titles · adjust the grid automatically when the window is resized |
| **Watch** | Smaller suggested videos next to the player, with the menu button back in place · maximum sidebar width |
| **Channel** | Videos and Shorts per row · wide layout |

Everything is set from the toolbar popup, in a light or dark theme.

## Before and after

| YouTube by default | With Tubefixer |
| :---: | :---: |
| ![Home page by default](docs/store/screenshots/1-home-before.png) | ![Home page with Tubefixer](docs/store/screenshots/2-home-after.png) |
| ![Watch page by default](docs/store/screenshots/3-watch-before.png) | ![Watch page with Tubefixer](docs/store/screenshots/4-watch-after.png) |

<details>
<summary><b>The settings popup</b></summary>
<br>

![Tubefixer settings popup](docs/store/screenshots/5-settings.png)

</details>

## Privacy

Tubefixer collects nothing: no analytics, no tracking, no network requests. It runs only on `youtube.com` and your settings stay in your browser. Read the full [privacy policy](./PRIVACY.md).

## Install manually

The [Chrome Web Store](https://chromewebstore.google.com/detail/tubefixer-layout-grid-for/helmpegbghdhgmhmeadlffgdophdoclc) is the easiest way and keeps you up to date. To load a release yourself:

1. Download the zip from the [latest release](https://github.com/Drawer/tubefixer/releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.

Firefox Add-ons is not available yet.

## Build from source

```bash
git clone https://github.com/Drawer/tubefixer.git
cd tubefixer
npm ci
npm run build
```

Load the `build/` folder as an unpacked extension. See [CONTRIBUTING](./CONTRIBUTING.md) for the development setup. Issues and pull requests are welcome.

## Origin

Tubefixer started as a continuation of [YouTube Row Fixer](https://github.com/sapondanaisriwan/youtube-row-fixer) by [@sapondanaisriwan](https://github.com/sapondanaisriwan) and is now developed independently.

## License

[MIT](./LICENSE)

<sub>Tubefixer is not affiliated with or endorsed by YouTube or Google. YouTube is a trademark of Google LLC.</sub>
