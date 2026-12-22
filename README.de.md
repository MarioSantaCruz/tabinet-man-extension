# Tabinet Man

[Español](README.md) · [English](README.en.md) · [Italiano](README.it.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Projekt-Website](https://mariosantacruz.github.io/tabinet-man-extension/index.de.html) · [Demo](https://youtu.be/oWOAwWoRKxc)

Ich habe Tabinet Man entwickelt, um mir weiterhin Videos anzusehen, während ich in Visual Studio Code programmiere. Damit kannst du dir ein Tutorial, eine Vorlesung oder einen Live-Stream in einem schwebenden Bild-in-Bild-Fenster (PiP) ansehen, während du arbeitest, lernst oder spielst.

Tabinet Man ist Teil von **One Week, One Project**. Ich habe die ursprünglichen Ziele erreicht und den Umfang erweitert, bis die Erweiterung in Chrome Web Store und Mozilla Add-ons veröffentlicht wurde.

Version 1.0 markiert die weltweite Veröffentlichung von Tabinet Man. Ich habe die Sprachunterstützung auf sieben Sprachen erweitert und die Tastenkombinationen, die integrierte Anleitung sowie die Hinweise verbessert. Außerdem habe ich die Website, die Dokumentation und die Datenschutzerklärung an diese Sprachen angepasst. Die Erweiterung ist weiterhin kostenlos und sammelt keine Daten und sendet auch keine an Server.

## Abschluss der ersten Woche

Ich habe die vier Ziele des ursprünglichen [README](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md) erreicht:

- PiP mit einem Video und einer Schaltfläche auf dem Teststand testen.
- Das schwebende Fenster über das Symbol öffnen und beim Wechseln zwischen Anwendungen sichtbar halten.
- Auf YouTube und auf einer Seite mit HTML5-Video testen.
- Die Installation dokumentieren und eine Demo veröffentlichen.

Außerdem habe ich die Erweiterung in beiden Stores veröffentlicht, ihr visuelles Erscheinungsbild gestaltet und eine eigene Website sowie eine Anleitung erstellt.

## Kompatibilität und Installation

Tabinet Man ist für Desktop-Browser unter Windows konzipiert. Für Version 1.0 ist Chromium 123 oder höher für Chrome, Brave und Edge bzw. Firefox 153 oder höher erforderlich.

| Browser | Installation |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 oder höher) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Öffne den Link in deinem Browser und füge Tabinet Man hinzu. Erlaube unter Edge die Erweiterungen aus anderen Shops, falls der Browser dich dazu auffordert.

Diese Anleitung beschreibt Version 1.0 des Repositorys. In den Stores wird die aktuellste freigegebene Version angeboten, die möglicherweise älter ist. Version 1.0 richtet sich nach der Sprache der Browser-Benutzeroberfläche. Die Benutzeroberfläche ist auf Spanisch, Englisch, Italienisch, Französisch, brasilianischem Portugiesisch, Deutsch und Russisch verfügbar. Bei nicht unterstützten Sprachen wird Englisch verwendet.

## Funktionen

- Das schwebende Fenster über das Symbol mit einem geladenen Video öffnen und schließen, auch wenn dieses pausiert ist.
- Das Video beim Wechseln zwischen Tabs oder Anwendungen sichtbar halten.
- Die gerade abgespielten Videos werden priorisiert, und es wird das Video mit dem größten sichtbaren Bereich ausgewählt, sofern dies eindeutig ist. Kann kein Video ausgewählt werden, wird auf dem Symbol ein Hinweis angezeigt.
- PiP öffnen und den Browser minimieren über eine Tastenkombination oder das Symbolmenü.
- Die integrierte Anleitung und die zugewiesenen Tastenkombinationen nachlesen. Die Anleitung enthält die Schritte für den experimentellen Automatikmodus für Brave.

## Verwendung

**Du musst nicht allen Websites Zugriff gewähren.** Tabinet Man nutzt vorübergehenden Zugriff auf den Video-Tab. Wenn der Browser um Erlaubnis bittet, erlaube den Zugriff auf diese Website und klicke erneut auf das Symbol.

1. Öffne ein kompatibles Video und warte, bis es geladen ist. Es kann pausiert sein.
2. Drücke **Tabinet Man** in der Erweiterungsleiste. Wenn Firefox eine Bestätigung verlangt, drücke die Schaltfläche der Meldung oder verwende **Enter**, wenn der Fokus auf der Schaltfläche liegt. Drücke **Esc**, um den Vorgang abzubrechen.
3. Wechsle zu einem anderen Tab oder einer anderen Anwendung. Um das schwebende Fenster zu schließen, kehre zum Video-Tab zurück und klicke erneut auf das Symbol.

Die unter Windows vorgeschlagenen Tastenkombinationen lauten:

| Aktion | Tastenkombination |
| --- | --- |
| Bild-in-Bild öffnen oder schließen | Ctrl + Shift + Y |
| Mit PiP minimieren | Ctrl + Shift + 7 |
| PiP schließen | Ctrl + Shift + 8 |

Verwende die Tastenkombinationen im Video-Tab. **PiP schließen** - Das Video bleibt auf der Seite und das schwebende Fenster wird nicht erneut geöffnet, wenn du die Tastenkombination wiederholst.

Um die zugewiesenen Tastenkombinationen einzusehen, öffne die Anleitung über die Startmeldung oder über die Optionen unter Tabinet Man im Erweiterungsmanager.

Die Tastenkombinationen sind Vorschläge, keine garantierten Zuweisungen. Falls eine andere Erweiterung oder der Browser selbst eine Kombination bereits verwendet, schau dir die im Handbuch aufgeführten Tastenkombinationen an und wähle in den Einstellungen eine freie Kombination aus. Das Symbol und die Option **Mit PiP minimieren** im Menü funktionieren auch ohne Tastenkombinationen weiterhin.

Der manuelle Modus funktioniert mit HTML5-Videos im Hauptdokument, die PiP unterstützen. Befindet sich der Player in einem iframe, öffne das Video auf der Ursprungsseite.

### Automatisches PiP in Brave

Dieser Modus ist optional und hängt von Brave und der Website ab. Tabinet Man ändert die Browsereinstellungen nicht. Wenn Brave nach der Erlaubnis für automatisches PiP fragt, wähle **Bei allen Besuchen zulassen**, um deine Auswahl auf dieser Website zu speichern, oder **Dieses Mal zulassen**, um es auszuprobieren. Das Symbol und die Tastenkombinationen funktionieren auch ohne diese Berechtigung.

Wenn deine Version von Brave die experimentellen Einstellungen enthält, kannst du der [GIF-Anleitung zur Konfiguration auf Spanisch](recursos/tabinet-man-activar-pip-brave.gif) folgen.

1. Suche in `brave://flags` nach `picture in picture` und wähle **Enabled** in `auto-picture-in-picture-on-window-occluded` und `browser-initiated-automatic-picture-in-picture` aus. Starte den Browser neu.
2. Spiele ein Video mit Ton ab, wechsle den Tab und reagiere auf die Meldung von Brave, falls sie erscheint.
3. Kehre zum Video-Tab zurück und wechsle zu einem anderen Fenster, das Brave vollständig verdeckt.

Wenn die Einstellungen nicht mehr angezeigt werden oder sich das schwebende Fenster beim Minimieren mit der Minimieren-Schaltfläche von Windows nicht öffnet, verwende den manuellen Modus oder **Mit PiP minimieren**.

## Lokale Entwicklung und Tests

Klone das Repository oder lade die ZIP-Datei von GitHub herunter und entpacke sie.

- **Chrome, Brave und Edge:** öffne den Erweiterungsmanager, aktiviere den Entwicklermodus und lade den Ordner, der `manifest.json` enthält.
- **Firefox:** öffne `about:debugging#/runtime/this-firefox`, klicke auf **„Temporäres Add-on laden“** und wähle `manifest.json` aus. Die temporäre Installation bleibt so lange bestehen, bis du Firefox neu startest.

| Browser | Erweiterungen | Tastenkombinationen |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Tastenkombinationen verwalten |

Auf der [Testseite](pruebas/video.html) können lokale Videos oder Videos per URL getestet werden. So öffnest du sie per HTTP vom Stammverzeichnis des Repositorys aus:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Öffne [die Testseite](http://127.0.0.1:8000/pruebas/video.html). Die Testseite ist auf Spanisch. Wenn du sie direkt als Datei öffnest, überprüfe die Zugriffsberechtigung für lokale Dateien in den Details der Erweiterung. Ab Firefox 153 wird diese Berechtigung auch separat erteilt.

Um die automatisierten Tests für PiP, Berechtigungen, Hinweise, Tastenkombinationen, Ressourcen und Sprachen auszuführen, verwende Node.js 18 oder höher:

```sh
node --test
```

Um die spezifischen ZIP-Dateien für die beiden Shops aus demselben Quellcode zu erstellen, verwende Python 3. Das Skript enthält lediglich den Code, die Ressourcen der Erweiterung und deren Lizenzhinweise:

```sh
python distribucion/empaquetar.py ../tabinet-man-paquetes
```

## Architektur

Ich habe den Code in drei Ebenen gegliedert:

| Ebene | Verantwortlichkeit |
| --- | --- |
| [`presentacion/`](presentacion) | Verarbeitet das Symbol, die Tastenkombinationen, die Hinweise, die Anleitung und die Minimierungsfunktion. |
| [`negocio/`](negocio) | Wählt das Video aus und entscheidet, ob das schwebende Fenster geöffnet, beibehalten oder geschlossen werden soll. |
| [`datos/`](datos) | Ruft die Videos von der Seite ab und verwendet die PiP-API. |

Die Meldungen der Benutzeroberfläche befinden sich unter [`_locales/`](_locales) und werden über das Internationalisierungssystem von WebExtensions bereitgestellt. Um eine weitere Sprache hinzuzufügen, muss deren Katalog mit denselben Schlüsseln erstellt werden.

## Datenschutz

Tabinet Man verwendet `activeTab` und `scripting` zur Steuerung des PiP des vom Benutzer ausgewählten Tabs, `storage` zur Speicherung, ob der erste Hinweis angezeigt wurde, und `contextMenus` für das Symbolmenü. Es werden keine Daten erfasst oder an Server gesendet. Siehe die [Datenschutzerklärung](PRIVACIDAD.de.md).

## Verlauf

Sieh dir den [Änderungsverlauf](CHANGELOG.md) und die [markierten Versionen](https://github.com/MarioSantaCruz/tabinet-man-extension/tags) des Quellcodes an.

## Lizenzen

© 2026 Mario Santa Cruz.

| Komponente | Lizenz |
| --- | --- |
| JavaScript, CSS, funktionale Struktur von HTML, Manifest, Skripte und Tests | [GPL-3.0-only](LICENSE) |
| Originaltexte und Übersetzungen | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logo, TabTab, Symbole und markeneigene Illustrationen | [Alle Rechte vorbehalten](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Testvideo und Aufzeichnung der Anleitung | [Aufnahmen von Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Siehe die [Drittanbieter-Credits](THIRD_PARTY_NOTICES.md) und den [Leitfaden zum Mitwirken](CONTRIBUTING.md). Die offizielle Version ist kostenlos.

Die [Projekt-Website](https://mariosantacruz.github.io/tabinet-man-extension/index.de.html) wird über GitHub Pages ab [`docs/`](docs) veröffentlicht. Sie enthält die Links zur Installation, die Datenschutzerklärung und die Quellenangaben zur Demo.
