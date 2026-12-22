# Tabinet Man

[Español](README.md) · [English](README.en.md) · [Italiano](README.it.md) · [Português (Brasil)](README.pt-br.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Site web du projet](https://mariosantacruz.github.io/tabinet-man-extension/index.fr.html) · [Démonstration](https://youtu.be/oWOAwWoRKxc)

J'ai créé Tabinet Man pour pouvoir continuer à regarder des vidéos tout en programmant dans Visual Studio Code. Vous pouvez l'utiliser pour regarder un tutoriel, un cours ou un live dans une fenêtre flottante en mode « image dans l'image » (PiP) tout en travaillant, en étudiant ou en jouant.

Tabinet Man fait partie de **One Week, One Project**. J'ai atteint les objectifs initiaux et élargi la portée du projet jusqu'à la publication de l'extension sur Chrome Web Store et Mozilla Add-ons.

La version 1.0 marque le lancement mondial de Tabinet Man. J'ai étendu la prise en charge à sept langues et amélioré les raccourcis, le guide intégré et les notifications. J'ai également adapté le site web, la documentation et la politique de confidentialité à ces langues. L'extension reste gratuite et ne collecte ni n'envoie de données vers des serveurs.

## Bilan de la première semaine

J'ai atteint les quatre objectifs du [README initial](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md) :

- Tester PiP avec une vidéo et un bouton sur le banc d'essai.
- Ouvrir la fenêtre flottante à partir de l'icône et la garder visible lorsque vous changez d'application.
- Le tester sur YouTube et sur une page contenant une vidéo HTML5.
- Documenter son installation et publier une démo.

De plus, j'ai publié l'extension sur les deux boutiques en ligne, j'ai conçu son identité visuelle et j'ai créé un site web ainsi qu'un guide dédié.

## Compatibilité et installation

Tabinet Man est conçu pour les navigateurs de bureau sous Windows. La version 1.0 nécessite Chromium 123 ou une version ultérieure pour Chrome, Brave et Edge, ou Firefox 153 ou une version ultérieure.

| Navigateur | Installation |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 ou version ultérieure) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Ouvrez le lien dans votre navigateur et ajoutez Tabinet Man. Dans Edge, autorisez les extensions provenant d'autres boutiques si le navigateur vous le demande.

Ce guide décrit la version 1.0 du dépôt. Les boutiques proposent la version approuvée la plus récente, qui peut être antérieure. La version 1.0 s'adapte à la langue de l'interface du navigateur. L'interface est disponible en espagnol, anglais, italien, français, portugais du Brésil, allemand et russe. Si la langue du navigateur n'est pas prise en charge, Tabinet Man utilise l'anglais.

## Fonctions

- Ouvrir et fermer la fenêtre flottante à partir de l'icône avec une vidéo chargée, même en pause.
- Garder la vidéo affichée lorsque l'on change d'onglet ou d'application.
- Donner la priorité aux vidéos en cours de lecture et choisir celle dont la zone visible est la plus grande lorsque cela ne fait aucun doute. S'il est impossible d'en choisir une, l'icône affiche un message d'avertissement.
- Ouvrir PiP et réduire la fenêtre du navigateur à l'aide d'un raccourci ou du menu accessible via l'icône.
- Consulter le guide intégré et les raccourcis clavier associés. Le guide décrit les étapes du mode automatique expérimental pour Brave.

## Utilisation

**Vous n'avez pas besoin d'autoriser l'accès à tous les sites.** Tabinet Man utilise un accès temporaire à l'onglet de la vidéo. Si le navigateur vous demande l'autorisation, autorisez l'accès à ce site, puis cliquez à nouveau sur l'icône.

1. Ouvrez une vidéo compatible et attendez qu'elle se charge. Elle peut être en pause.
2. Appuyez sur **Tabinet Man** dans la barre d'extensions. Si Firefox demande une confirmation, appuyez sur le bouton de la notification ou utilisez **Enter** si le bouton a le focus. Appuyez sur **Esc** pour annuler.
3. Changez d'onglet ou d'application. Pour fermer la fenêtre flottante, revenez à l'onglet de la vidéo et appuyez à nouveau sur l'icône.

Les raccourcis suggérés sous Windows sont les suivants :

| Action | Raccourci |
| --- | --- |
| Ouvrir ou fermer le PiP (Picture-in-Picture) | Ctrl + Shift + Y |
| Réduire avec PiP | Ctrl + Shift + 7 |
| Fermer PiP | Ctrl + Shift + 8 |

Utilisez les raccourcis dans l'onglet de la vidéo. **Fermer PiP** : la vidéo reste affichée sur la page et la fenêtre flottante ne s'ouvre plus si vous répétez le raccourci.

Pour consulter les raccourcis clavier attribués, ouvrez le guide à partir de la notification initiale ou depuis les options de Tabinet Man dans le gestionnaire d'extensions.

Les raccourcis sont des suggestions, et non des attributions garanties. Si une autre extension ou le navigateur lui-même utilise déjà une combinaison, consultez les raccourcis attribués dans le guide et choisissez une combinaison disponible dans les paramètres. L'icône et l'option **Réduire avec PiP** du menu continuent de fonctionner sans raccourcis.

Le mode manuel fonctionne avec les vidéos HTML5 compatibles avec PiP dans le document principal. Si le lecteur se trouve dans une iframe, ouvrez la vidéo sur son site d'origine.

### PiP automatique sur Brave

Ce mode est facultatif et dépend de Brave et du site. Tabinet Man ne modifie pas les paramètres du navigateur. Si Brave vous demande l'autorisation pour le PiP automatique, choisissez **Autoriser à chaque visite** pour enregistrer votre choix sur ce site ou **Autoriser cette fois-ci** pour l'essayer. L'icône et les raccourcis fonctionnent sans cette autorisation.

Si votre version de Brave inclut les paramètres expérimentaux, vous pouvez suivre le [GIF de configuration en espagnol](recursos/tabinet-man-activar-pip-brave.gif).

1. Dans `brave://flags`, recherchez `picture in picture`, puis sélectionnez **Enabled** dans `auto-picture-in-picture-on-window-occluded` et `browser-initiated-automatic-picture-in-picture`. Redémarrez le navigateur.
2. Lancez la lecture d'une vidéo avec le son, changez d'onglet et répondez à la notification de Brave si elle s'affiche.
3. Revenez à l'onglet de la vidéo et ouvrez une autre fenêtre qui recouvre entièrement Brave.

Si les paramètres n'apparaissent plus ou si la fenêtre flottante ne s'ouvre pas lorsque vous réduisez la fenêtre à l'aide du bouton de réduction de Windows, utilisez le mode manuel ou **Réduire avec PiP**.

## Développement et tests locaux

Clonez le dépôt ou téléchargez le fichier ZIP à partir de GitHub, puis décompressez-le.

- **Chrome, Brave et Edge :** ouvrez le gestionnaire d'extensions, activez le mode développeur et chargez le dossier contenant `manifest.json`.
- **Firefox :** ouvrez `about:debugging#/runtime/this-firefox`, cliquez sur **« Charger le module complémentaire temporaire »** et sélectionnez `manifest.json`. L'installation temporaire reste active jusqu'à ce que vous redémarriez Firefox.

| Navigateur | Extensions | Raccourcis |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Gérer les raccourcis des extensions |

La [page de test](pruebas/video.html) permet de tester des vidéos locales ou via une URL. Pour l'ouvrir via HTTP depuis la racine du dépôt :

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrez [la page de test](http://127.0.0.1:8000/pruebas/video.html). La page de test est en espagnol. Si vous l'ouvrez directement en tant que fichier, vérifiez l'autorisation d'accès aux fichiers locaux dans les détails de l'extension. À partir de la version Firefox 153, cette autorisation est également accordée séparément.

Pour exécuter les tests automatisés de PiP (autorisations, notifications, raccourcis, ressources et langues), utilisez Node.js 18 ou une version ultérieure :

```sh
node --test
```

Pour générer les fichiers ZIP spécifiques aux deux boutiques à partir du même code source, utilisez Python 3. Le script ne contient que le code, les ressources de l'extension et ses mentions de licence :

```sh
python distribucion/empaquetar.py ../tabinet-man-paquetes
```

## Architecture

J'ai organisé le code en trois niveaux :

| Couche | Responsabilité |
| --- | --- |
| [`presentacion/`](presentacion) | Prend en charge l'icône, les raccourcis, les notifications, le guide et la minimisation. |
| [`negocio/`](negocio) | Sélectionne la vidéo et décide s'il faut ouvrir, conserver ou fermer la fenêtre flottante. |
| [`datos/`](datos) | Récupère les vidéos de la page et appelle l'API de PiP. |

Les messages de l'interface se trouvent dans [`_locales/`](_locales), via le système d'internationalisation de WebExtensions. Pour ajouter une autre langue, il faut créer son catalogue en utilisant les mêmes clés.

## Confidentialité

Tabinet Man utilise `activeTab` et `scripting` pour contrôler le PiP de l'onglet choisi par l'utilisateur, `storage` pour se souvenir si l'avertissement initial a été affiché et `contextMenus` pour le menu de l'icône. Il ne collecte ni n'envoie de données à des serveurs. Consultez la [politique de confidentialité](PRIVACIDAD.fr.md).

## Historique

Consultez l'[historique des modifications](CHANGELOG.md) et les [versions marquées](https://github.com/MarioSantaCruz/tabinet-man-extension/tags) du code source.

## Licences

© 2026 Mario Santa Cruz.

| Composant | Licence |
| --- | --- |
| JavaScript, CSS, structure fonctionnelle de HTML, manifeste, scripts et tests | [GPL-3.0-only](LICENSE) |
| Textes originaux et traductions | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logo, TabTab, icônes et illustrations originales de la marque | [Tous droits réservés](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Vidéo de test et enregistrement du guide | [Enregistrements de Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Consultez les [crédits des tiers](THIRD_PARTY_NOTICES.md) et le [guide de contribution](CONTRIBUTING.md). L'édition officielle est gratuite.

Le [site web du projet](https://mariosantacruz.github.io/tabinet-man-extension/index.fr.html) est mis en ligne via GitHub Pages depuis [`docs/`](docs). Il comprend les liens d'installation, la politique de confidentialité et les crédits de la démo.
