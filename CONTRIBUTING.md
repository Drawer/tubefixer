# Contributing

Thank you for considering contributing to our project! Your contributions help make it better.

## Quick Start

1. **Clone the project**:

```bash
$ git clone https://github.com/Drawer/tubefixer.git
```

2. **Install dependencies** (needs Node.js 22.12 or newer):

```bash
$ npm install
```

## Development

```bash
$ npm run dev
```

This rebuilds `build/` whenever you change a file. Reload the extension in your browser to see the change.

## Building

```bash
$ npm run build
```

This checks the code with ESLint and writes the Chrome version to `build/`. `npm run zip` also creates the Chrome and Firefox zips in `zip/`.

## Testing

```bash
$ npm test
```

This builds the extension and checks how many videos per row the grid script picks.

## Loading Extension

#### Chrome / Edge

1. Open `chrome://extensions` or `edge://extensions` in your browser.
2. Toggle on the "Developer mode".
3. Click on "Load unpacked" button.
4. Select the `tubefixer/build` folder.

Feel free to reach out if you have any questions or need further assistance. We appreciate your contributions! 🚀
