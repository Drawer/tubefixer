# Contributing

Thank you for considering contributing to our project! Your contributions help make it better.

## Quick Start

1. **Clone the project**:

```bash
$ git clone https://github.com/Drawer/tubefixer.git
```

2. **Install dependencies**:

```bash
$ npm install
```

## Development

To start development, run:

```bash
$ npm run dev
```

## Building

To build the project, use:

```bash
$ npm run build
```

## Loading Extension

#### Chrome / Edge

1. Open `chrome://extensions` or `edge://extensions` in your browser.
2. Toggle on the "Developer mode".
3. Click on "Load unpacked" button.
4. Select the folder
   - `tubefixer/dist` for development.
   - `tubefixer/build` for building.

Feel free to reach out if you have any questions or need further assistance. We appreciate your contributions! 🚀

> **Note:** `npm run zip` leaves the Firefox manifest in `build/`. Run `npm run build` again before loading `build/` in Chrome.
