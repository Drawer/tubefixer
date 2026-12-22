## Tubefixer (formerly YouTube Row Fixer)

### Unreleased
- Installing the extension no longer opens the GitHub page.

### v1.4.0
- New: "Max sidebar width" on the watch page. The column with suggested videos is capped at the old width by default, also on wide screens ([original #94](https://github.com/sapondanaisriwan/youtube-row-fixer/issues/94)).
- The sliders now change the page while you drag them.
- Fixed: "Shorts per row" did nothing on the current YouTube home and subscriptions pages.
- The popup now says which channel tabs the channel settings apply to.
- Fixed: screen readers now announce the names of the sliders.

### v1.3.1
- Fixed: after visiting a channel page, the home page could use the channel page number of videos per row.

### v1.3.0
- The settings popup is rebuilt without UI libraries: same look, much smaller.
- The extension no longer exposes its files to web pages.
- Firefox now correctly requires version 128 or newer.
- Built with Vite; all packages are up to date.

### v1.2.2
- "Fix suggested videos layout" is now enabled by default (your own choice is kept if you changed it before).

### v1.2.1
- Fixed: the open YouTube tabs are now reloaded automatically after installing or updating the extension, so no manual refresh is needed.
- Fixed: turning the extension on or off now takes effect right away (the open YouTube tabs are reloaded).
- Fixed: changing a setting in the popup now makes YouTube recalculate its grid immediately (for example "Auto-adjust videos per row").

### v1.2.0
- Renamed to Tubefixer with a new icon and logo.
- Maintained fork started after the original repository became inactive.
- Fixed: bring back the old size of the suggested videos on the watch page ([original #94](https://github.com/sapondanaisriwan/youtube-row-fixer/issues/94)).
- Fixed: intermittent YouTube startup crash ([original #97](https://github.com/sapondanaisriwan/youtube-row-fixer/pull/97), by @mospira).
- Removed donation links and links to the original store listings.


### v1.0.7
- Fixed: script not working with "Shorts reel" and "Breaking news" section on the small resolution. ([#13], [#14])

[#13]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/13
[#14]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/14

### v1.0.6

- Add a toggle option for "Dynamic videos per row".

### v1.0.5

- Rebuild the project.
- Add dynamic videos per row with a resolution of less than 1024 pixel. [#11] [#12]
- Add new features "Display Full Title" and "Customizing Post Per Row".

![preview](https://github.com/sapondanaisriwan/youtube-row-fixer/assets/64634605/2adb83da-ffa3-47be-a736-6bc431945e30)

[#11]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/11
[#12]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/12

### v1.0.3

- Fixed [#7] not working with skeleton element.

[#7]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/7

### v1.0.1

- Fixed [#2] the hide channel profile not working when the unload element appeared.
- Fixed [#3] script doesn't inject.

[#2]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/2
[#3]: https://github.com/sapondanaisriwan/youtube-row-fixer/issues/3

### v1.0.0

- First release
