# Tabinet Man

[Español](README.md) · [Italiano](README.it.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-br.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Project website](https://mariosantacruz.github.io/tabinet-man-extension/index.en.html) · [Demo](https://youtu.be/oWOAwWoRKxc)

I made Tabinet Man to keep watching videos while coding in Visual Studio Code. You can keep a tutorial, lecture or live stream in a floating Picture-in-Picture (PiP) window while you work, study or play.

Tabinet Man is part of **One Week, One Project**. I completed the original goals and expanded the project to publish the extension on Chrome Web Store and Mozilla Add-ons.

Version 1.0 is the global launch edition of Tabinet Man. I expanded support to seven languages and improved the shortcuts, the built-in guide, and the notifications. I also adapted the website, documentation, and privacy policy to those languages. The extension remains free and does not collect or send data to servers.

## End of the first week

I completed the four goals of the [original README](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md):

- Test PiP with a video and a button on the test page.
- Open the floating window from the extension icon and keep it visible when switching applications.
- Test it on YouTube and on an HTML5 video page.
- Document installation and publish a demo.

I also published the extension in both stores, designed its visual identity, and added a project website and built-in guide.

## Compatibility and installation

Tabinet Man is designed for desktop browsers on Windows. Version 1.0 requires Chromium 123 or later for Chrome, Brave and Edge, or Firefox 153 or later.

| Browser | Installation |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 or later) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Open the link using your browser and add Tabinet Man. Edge may ask you to allow extensions from other stores.

This guide describes version 1.0 in this repository. The stores offer the latest approved version, which may be older. Version 1.0 follows the browser’s display language. It supports Spanish, English, Italian, French, Brazilian Portuguese, German and Russian, and falls back to English for other languages.

## Features

- Open and close the floating window from the icon with a loaded video, even when paused.
- Keep the video visible while switching tabs or applications.
- Prioritize playing videos and select the one with the largest visible area when the choice is clear. If no clear choice can be made, the icon displays a notice.
- Open PiP and minimize the browser using a shortcut or the extension icon menu.
- Consult the built-in guide and assigned shortcuts, including experimental automatic PiP instructions for Brave.

## Using Tabinet Man

**You don’t need to grant access to all sites.** Tabinet Man uses temporary access to the video tab. If prompted, allow access to that site and click the icon again.

1. Open a compatible video and wait for it to load. It may be paused or playing.
2. Click **Tabinet Man** in the browser toolbar. If Firefox asks for confirmation, click the button in the prompt or press **Enter** if the button is focused. Press **Esc** to cancel.
3. Switch tabs or applications. To close PiP, return to the video tab and click the icon again.

| Action | Suggested Windows shortcut |
| --- | --- |
| Open or close PiP | Ctrl + Shift + Y |
| Minimize with PiP | Ctrl + Shift + 7 |
| Close PiP | Ctrl + Shift + 8 |

Use the shortcuts in the video tab. **Close PiP** returns the video to the page. Pressing it again leaves PiP closed.

To see your assigned shortcuts, open the guide from the first notice or from Tabinet Man’s options in your browser’s extension manager.

Suggested shortcuts are not guaranteed to be assigned. If another extension or the browser already uses a combination, check the assigned shortcuts in the guide and choose an available one in the settings. The icon and **Minimize with PiP** menu option still work without shortcuts.

Manual PiP works with compatible HTML5 video players in the tab's main document. If the player is inside an iframe, open the video on its original site.

### Automatic PiP in Brave

Automatic PiP is optional and depends on Brave and the site. Tabinet Man does not change browser settings. If Brave asks for automatic PiP permission, choose **Allow on every visit** to remember your choice for that site or **Allow this time** to try it once. The icon and shortcuts work without this permission.

If your version of Brave includes the experimental settings, you can follow the [animated guide in Spanish](recursos/tabinet-man-activar-pip-brave.gif).

1. In `brave://flags`, search for `picture in picture`. Set `auto-picture-in-picture-on-window-occluded` and `browser-initiated-automatic-picture-in-picture` to **Enabled** and restart Brave.
2. Play a video with sound, switch tabs and respond to Brave’s prompt if it appears.
3. Return to the video tab and switch to a window that completely covers Brave.

If the settings are unavailable or the Windows minimize button leaves the video in the tab, use the icon or **Minimize with PiP**.

## Local development and testing

Clone or download this repository.

- In Chrome, Brave or Edge, open the extensions manager, enable developer mode and load the unpacked folder containing `manifest.json`.
- In Firefox, visit `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select `manifest.json`. The temporary installation lasts until Firefox is restarted.

| Browser | Extensions | Shortcuts |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Manage Extension Shortcuts |

The [test page](pruebas/video.html) can play local videos or direct video URLs. To serve it:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the test page](http://127.0.0.1:8000/pruebas/video.html), which is in Spanish. When testing directly from a local file, check the extension's local file access permission. Firefox 153 or later also requires a separate file access permission.

Run the automated tests with Node.js 18 or newer:

```sh
node --test
```

Use Python 3 to build the store-specific ZIP packages from the same source. The script includes only the extension code, its resources and license notices:

```sh
python distribucion/empaquetar.py ../tabinet-man-packages
```

## Architecture

| Layer | Responsibility |
| --- | --- |
| [`presentacion/`](presentacion) | Icons, shortcuts, notices, guide and window minimization. |
| [`negocio/`](negocio) | Video selection and PiP control. |
| [`datos/`](datos) | Video detection and the PiP API. |

Interface messages are in [`_locales/`](_locales), using the WebExtensions internationalization system. To add another language, create its catalog with the same keys.

## Privacy

Tabinet Man uses `activeTab` and `scripting` to control PiP in the tab you choose, `storage` to remember whether the guide notice was shown, and `contextMenus` for the extension icon menu. It does not collect or send data to servers. See the [privacy policy](PRIVACIDAD.en.md).

## History

See the [changelog](CHANGELOG.md) and [tagged source versions](https://github.com/MarioSantaCruz/tabinet-man-extension/tags).

## Licenses

© 2026 Mario Santa Cruz.

| Component | License |
| --- | --- |
| JavaScript, CSS, functional HTML structure, manifest, scripts and tests | [GPL-3.0-only](LICENSE) |
| Original text and translations | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Original logo, TabTab, icons and brand illustrations | [All rights reserved](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Test video and guide recording | [Recordings by Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

See the [third-party credits](THIRD_PARTY_NOTICES.md) and [contribution guide](CONTRIBUTING.md). The official edition is free.

The [project website](https://mariosantacruz.github.io/tabinet-man-extension/index.en.html) is published through GitHub Pages from [`docs/`](docs). It includes installation links, the privacy policy and demo credits.
