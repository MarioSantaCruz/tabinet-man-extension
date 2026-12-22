# Tabinet Man

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-br.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Sito web del progetto](https://mariosantacruz.github.io/tabinet-man-extension/index.it.html) · [Demo](https://youtu.be/oWOAwWoRKxc)

Ho creato Tabinet Man per continuare a guardare video mentre programmo su Visual Studio Code. Puoi usarlo per guardare un tutorial, una lezione o una diretta in una finestra flottante in modalità picture-in-picture (PiP) mentre lavori, studi o giochi.

Tabinet Man fa parte di **One Week, One Project**. Ho raggiunto gli obiettivi iniziali e ho ampliato la portata del progetto fino a pubblicare l'estensione su Chrome Web Store e Mozilla Add-ons.

La versione 1.0 è l'edizione di lancio globale di Tabinet Man. Ho esteso il supporto a sette lingue e migliorato i tasti di scelta rapida, la guida integrata e le notifiche. Ho inoltre adattato il sito web, la documentazione e l'informativa sulla privacy a tali lingue. L'estensione rimane gratuita e non raccoglie né invia dati ai server.

## Conclusione della prima settimana

Ho raggiunto i quattro obiettivi del [README iniziale](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md):

- Provare PiP con un video e un pulsante sul banco di prova.
- Aprire la finestra flottante dall'icona e mantenerla visibile quando si passa da un'applicazione all'altra.
- Provarlo su YouTube e su una pagina con un video HTML5.
- Documentarne l'installazione e pubblicare una demo.

Inoltre, ho pubblicato l'estensione su entrambi gli store, ne ho progettato l'identità visiva e ho creato un sito web e una guida dedicati.

## Compatibilità e installazione

Tabinet Man è progettato per i browser desktop su Windows. La versione 1.0 richiede Chromium 123 o versioni successive per Chrome, Brave e Edge, oppure Firefox 153 o versioni successive.

| Browser | Installazione |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 o successivo) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Apri il link dal tuo browser e aggiungi Tabinet Man. In Edge, consenti l'installazione di estensioni da altri store se il browser te lo richiede.

Questa guida descrive la versione 1.0 del repository. Gli store offrono la versione approvata più recente, che potrebbe essere precedente. La versione 1.0 adotta la lingua dell'interfaccia del browser. L'interfaccia è disponibile in spagnolo, inglese, italiano, francese, portoghese brasiliano, tedesco e russo. Se la lingua del browser non è supportata, Tabinet Man utilizza l'inglese.

## Funzioni

- Aprire e chiudere la finestra flottante dall'icona con un video caricato, anche se in pausa.
- Mantenere il video visibile quando si passa a un’altra scheda o applicazione.
- Dare la priorità ai video in riproduzione e selezionare quello con l'area visibile maggiore, quando non vi siano dubbi. Se non è possibile selezionarne uno, l'icona mostra un avviso.
- Aprire PiP e ridurre a icona il browser tramite una scorciatoia o il menu dell'icona.
- Consultare la guida integrata e le scorciatoie assegnate. La guida include i passaggi della modalità automatica sperimentale per Brave.

## Uso

**Non è necessario concedere l'accesso a tutti i siti.** Tabinet Man usa l'accesso temporaneo alla scheda del video. Se il browser richiede l'autorizzazione, concedi l'accesso a quel sito e premi nuovamente l'icona.

1. Apri un video compatibile e attendi che si carichi. Può essere in pausa.
2. Premi **Tabinet Man** nella barra delle estensioni. Se Firefox richiede conferma, premi il pulsante di notifica oppure usa **Enter** se il pulsante ha il focus. Premi **Esc** per annullare.
3. Passa a un'altra scheda o a un'altra applicazione. Per chiudere la finestra flottante, torna alla scheda del video e tocca nuovamente l'icona.

Le scorciatoie suggerite in Windows sono:

| Azione | Scorciatoia |
| --- | --- |
| Apri o chiudi Picture-in-Picture | Ctrl + Shift + Y |
| Riduci a icona con PiP | Ctrl + Shift + 7 |
| Chiudi PiP | Ctrl + Shift + 8 |

Usa le scorciatoie nella scheda del video. **Chiudi PiP**: il video rimane nella pagina e, se ripeti la scorciatoia, la finestra flottante non si riapre.

Per visualizzare le scorciatoie assegnate, apri la guida dall'avviso iniziale o dalle opzioni di Tabinet Man nel gestore delle estensioni.

Le scorciatoie sono suggerimenti, non assegnazioni garantite. Se un’altra estensione o il browser stesso utilizza già una combinazione, consulta le scorciatoie assegnate nella guida e scegli una combinazione libera nelle impostazioni. L’icona e l’opzione **Riduci a icona con PiP** del menu continuano a funzionare anche senza scorciatoie.

La modalità manuale funziona con i video HTML5 compatibili con PiP nel documento principale. Se il lettore si trova all'interno di un iframe, apri il video sul sito di origine.

### PiP automatico in Brave

Questa modalità è facoltativa e dipende da Brave e dal sito. Tabinet Man non modifica le impostazioni del browser. Se Brave chiede l'autorizzazione per il PiP automatico, scegli **Consenti per tutte le visite** per salvare la tua scelta su quel sito oppure **Consenti questa volta** per provarlo. L'icona e le scorciatoie funzionano anche senza tale autorizzazione.

Se la tua versione di Brave include le impostazioni sperimentali, puoi seguire la [GIF di configurazione in spagnolo](recursos/tabinet-man-activar-pip-brave.gif).

1. In `brave://flags`, cerca `picture in picture` e seleziona **Enabled** in `auto-picture-in-picture-on-window-occluded` e `browser-initiated-automatic-picture-in-picture`. Riavvia il browser.
2. Riproduci un video con l'audio, passa a un'altra scheda e rispondi alla notifica di Brave se compare.
3. Torna alla scheda del video e passa a un'altra finestra che copra completamente Brave.

Se le impostazioni non vengono più visualizzate o se, minimizzando con il pulsante di minimizzazione di Windows, non si apre la finestra flottante, utilizza la modalità manuale o **Riduci a icona con PiP**.

## Sviluppo e test locali

Clona il repository oppure scarica il file ZIP da GitHub e decomprimilo.

- **Chrome, Brave e Edge:** apri il gestore delle estensioni, attiva la modalità sviluppatore e carica la cartella che contiene `manifest.json`.
- **Firefox:** apri `about:debugging#/runtime/this-firefox`, premi **"Carica componente aggiuntivo temporaneo"** e seleziona `manifest.json`. L'installazione temporanea rimane attiva fino al riavvio di Firefox.

| Browser | Estensioni | Scorciatoie |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Gestisci scorciatoie delle estensioni |

La [pagina di test](pruebas/video.html) consente di riprodurre video locali o tramite URL. Per aprirla tramite HTTP dalla radice del repository:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Apri [la pagina di test](http://127.0.0.1:8000/pruebas/video.html). La pagina di test è in spagnolo. Se la apri direttamente come file, controlla l'autorizzazione di accesso ai file locali nei dettagli dell'estensione. A partire da Firefox 153, questa autorizzazione viene concessa anche separatamente.

Per eseguire i test automatizzati relativi a PiP, autorizzazioni, avvisi, scorciatoie, risorse e lingue, utilizza Node.js 18 o versioni successive:

```sh
node --test
```

Per preparare i file ZIP specifici per i due negozi partendo dallo stesso codice sorgente, usa Python 3. Lo script include solo il codice, le risorse dell'estensione e le relative note di licenza:

```sh
python distribucion/empaquetar.py ../tabinet-man-paquetes
```

## Architettura

Ho strutturato il codice in tre livelli:

| Livello | Responsabilità |
| --- | --- |
| [`presentacion/`](presentacion) | Gestisce l'icona, le scorciatoie, le notifiche, la guida e la minimizzazione. |
| [`negocio/`](negocio) | Seleziona il video e decide se aprire, mantenere o chiudere la finestra flottante. |
| [`datos/`](datos) | Recupera i video dalla pagina e chiama l'API di PiP. |

I messaggi dell'interfaccia si trovano in [`_locales/`](_locales), tramite il sistema di internazionalizzazione di WebExtensions. Per aggiungere un'altra lingua, è necessario creare il relativo catalogo utilizzando le stesse chiavi.

## Privacy

Tabinet Man utilizza `activeTab` e `scripting` per controllare il PiP della scheda selezionata dall'utente, `storage` per ricordare se è stato visualizzato l'avviso iniziale e `contextMenus` per il menu dell'icona. Non raccoglie né invia dati ai server. Consulta l'[informativa sulla privacy](PRIVACIDAD.it.md).

## Cronologia

Consulta la [cronologia delle modifiche](CHANGELOG.md) e le [versioni contrassegnate](https://github.com/MarioSantaCruz/tabinet-man-extension/tags) del codice sorgente.

## Licenze

© 2026 Mario Santa Cruz.

| Componente | Licenza |
| --- | --- |
| JavaScript, CSS, struttura funzionale di HTML, manifesto, script e test | [GPL-3.0-only](LICENSE) |
| Testi originali e traduzioni | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logo, TabTab, icone e illustrazioni originali del marchio | [Diritti riservati](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Video di prova e registrazione della guida | [Registrazioni di Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Consulta i [crediti di terze parti](THIRD_PARTY_NOTICES.md) e la [guida per contribuire](CONTRIBUTING.md). L'edizione ufficiale è gratuita.

Il [sito web del progetto](https://mariosantacruz.github.io/tabinet-man-extension/index.it.html) viene pubblicato tramite GitHub Pages a partire dal [`docs/`](docs). Include i link per l'installazione, l'informativa sulla privacy e i crediti della demo.
