# Tabinet Man

[Español](README.md) · [English](README.en.md) · [Italiano](README.it.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Site do projeto](https://mariosantacruz.github.io/tabinet-man-extension/index.pt-br.html) · [Demonstração](https://youtu.be/oWOAwWoRKxc)

Criei o Tabinet Man para continuar assistindo a vídeos enquanto programo no Visual Studio Code. Você pode usá-lo para assistir a um tutorial, uma aula ou uma transmissão ao vivo em uma janela flutuante no modo “picture-in-picture” (PiP) enquanto trabalha, estuda ou joga.

Tabinet Man faz parte de **One Week, One Project**. Cumpri as metas iniciais e ampliei o escopo até publicar a extensão em Chrome Web Store e Mozilla Add-ons.

A versão 1.0 é a edição de lançamento global do Tabinet Man. Ampliei o suporte para sete idiomas e aprimorei os atalhos, o guia integrado e as notificações. Também adaptei o site, a documentação e a política de privacidade a esses idiomas. A extensão continua sendo gratuita e não coleta nem envia dados para servidores.

## Encerramento da primeira semana

Cumpri as quatro metas do [README inicial](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md):

- Testar PiP com um vídeo e um botão na mesa de testes.
- Abrir a janela flutuante a partir do ícone e mantê-la visível ao alternar entre aplicativos.
- Testar no YouTube e em uma página com vídeo HTML5.
- Documentar a instalação e publicar uma demonstração.

Além disso, publiquei a extensão nas duas lojas, criei sua identidade visual e incluí um site e um guia próprio.

## Compatibilidade e instalação

O Tabinet Man foi desenvolvido para navegadores de desktop no Windows. A versão 1.0 requer o Chromium 123 ou posterior para o Chrome, o Brave e o Edge, ou o Firefox 153 ou posterior.

| Navegador | Instalação |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 ou posterior) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Abra o link no seu navegador e adicione Tabinet Man. No Edge, habilite as extensões de outras lojas, caso o navegador solicite.

Este guia descreve a versão 1.0 do repositório. As lojas oferecem a versão aprovada mais recente, que pode ser anterior. A versão 1.0 segue o idioma da interface do navegador. A interface está disponível em espanhol, inglês, italiano, francês, português do Brasil, alemão e russo. Se o idioma do navegador não for compatível, o Tabinet Man utiliza o inglês.

## Funções

- Abrir e fechar a janela flutuante a partir do ícone com um vídeo carregado, mesmo quando estiver em pausa.
- Manter o vídeo visível ao alternar entre abas ou aplicativos.
- Priorizar os vídeos em exibição e escolher aquele com maior área visível quando for inequívoco. Se não for possível escolher um, o ícone exibe um aviso.
- Abrir PiP e minimizar o navegador usando um atalho ou o menu do ícone.
- Consultar o guia integrado e os atalhos atribuídos. O guia inclui as etapas do modo automático experimental para Brave.

## Uso

**Você não precisa conceder acesso a todos os sites.** O Tabinet Man usa acesso temporário à aba do vídeo. Se o navegador solicitar permissão, permita o acesso a esse site e clique novamente no ícone.

1. Abra um vídeo compatível e aguarde até que ele carregue. Ele pode estar em pausa.
2. Pressione **Tabinet Man** na barra de extensões. Se o Firefox solicitar confirmação, pressione o botão do aviso ou use **Enter** se o botão estiver em foco. Pressione **Esc** para cancelar.
3. Mude de aba ou de aplicativo. Para fechar a janela flutuante, volte para a aba do vídeo e clique no ícone novamente.

Os atalhos sugeridos no Windows são:

| Ação | Atalho |
| --- | --- |
| Abrir ou fechar o Picture-in-Picture | Ctrl + Shift + Y |
| Minimizar com PiP | Ctrl + Shift + 7 |
| Fechar PiP | Ctrl + Shift + 8 |

Use os atalhos na aba do vídeo. **Fechar PiP** mantém o vídeo na página e não reabre a janela flutuante se você repetir o atalho.

Para consultar os atalhos atribuídos, abra o guia a partir da mensagem inicial ou pelas opções de Tabinet Man no gerenciador de extensões.

Os atalhos são sugestões, não atribuições garantidas. Se outra extensão ou o próprio navegador já estiver usando uma combinação, consulte os atalhos atribuídos no guia e escolha uma combinação disponível nas configurações. O ícone e a opção **Minimizar com PiP** do menu continuam funcionando mesmo sem atalhos.

O modo manual funciona com vídeos HTML5 compatíveis com PiP no documento principal. Se o reprodutor estiver dentro de um iframe, abra o vídeo no site de origem.

### PiP automático no Brave

Esse modo é opcional e depende do Brave e do site. Tabinet Man não altera as configurações do navegador. Se Brave perguntar sobre o PiP automático, escolha **Permitir em todas as visitas** para salvar sua escolha nesse site ou **Permitir desta vez** para testá-lo. O ícone e os atalhos funcionam mesmo sem essa permissão.

Se a sua versão do Brave incluir as configurações experimentais, você pode seguir o [GIF de configuração em espanhol](recursos/tabinet-man-activar-pip-brave.gif).

1. Em `brave://flags`, procure `picture in picture` e selecione **Enabled** em `auto-picture-in-picture-on-window-occluded` e `browser-initiated-automatic-picture-in-picture`. Reinicie o navegador.
2. Reproduza um vídeo com som, mude de aba e responda ao aviso do Brave, caso ele apareça.
3. Volte para a aba do vídeo e mude para outra janela que cubra Brave por completo.

Se as configurações não aparecerem mais ou se, ao minimizar com o botão de minimizar do Windows, a janela flutuante não abrir, use o modo manual ou **Minimizar com PiP**.

## Desenvolvimento e testes locais

Clone o repositório ou baixe o arquivo ZIP em GitHub e descompacte-o.

- **Chrome, Brave e Edge:** abra o gerenciador de extensões, ative o modo de desenvolvedor e carregue a pasta que contém `manifest.json`.
- **Firefox:** abra `about:debugging#/runtime/this-firefox`, pressione **“Carregar complemento temporário”** e selecione `manifest.json`. A instalação temporária permanece ativa até você reiniciar o Firefox.

| Navegador | Extensões | Atalhos |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Gerenciar atalhos de extensões |

A [mesa de testes](pruebas/video.html) permite testar vídeos locais ou por URL. Para abri-la via HTTP a partir da raiz do repositório:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a mesa de testes](http://127.0.0.1:8000/pruebas/video.html). A mesa de testes está em espanhol. Se você abri-la diretamente como arquivo, verifique a permissão de acesso a arquivos locais nos detalhes da extensão. Na versão Firefox 153 ou posterior, essa permissão também é concedida separadamente.

Para executar os testes automatizados de PiP, permissões, avisos, atalhos, recursos e idiomas, use o Node.js 18 ou versão posterior:

```sh
node --test
```

Para preparar os arquivos ZIP específicos das duas lojas a partir do mesmo código-fonte, use Python 3. O script inclui apenas o código, os recursos da extensão e suas notificações de licença:

```sh
python distribucion/empaquetar.py ../tabinet-man-paquetes
```

## Arquitetura

Organizei o código em três camadas:

| Camada | Responsabilidade |
| --- | --- |
| [`presentacion/`](presentacion) | Gerencia o ícone, os atalhos, os avisos, o guia e a minimização. |
| [`negocio/`](negocio) | Seleciona o vídeo e decide se deve abrir, manter ou fechar a janela flutuante. |
| [`datos/`](datos) | Recupera os vídeos da página e chama a API de PiP. |

As mensagens da interface estão em [`_locales/`](_locales), por meio do sistema de internacionalização de WebExtensions. Para adicionar outro idioma, é necessário criar seu catálogo com as mesmas chaves.

## Privacidade

Tabinet Man usa `activeTab` e `scripting` para controlar o PiP da aba escolhida pelo usuário, `storage` para lembrar se o aviso inicial foi exibido e `contextMenus` para o menu do ícone. Não coleta nem envia dados para servidores. Consulte a [política de privacidade](PRIVACIDAD.pt-br.md).

## Histórico

Consulte o [histórico de alterações](CHANGELOG.md) e as [versões marcadas](https://github.com/MarioSantaCruz/tabinet-man-extension/tags) do código-fonte.

## Licenças

© 2026 Mario Santa Cruz.

| Componente | Licença |
| --- | --- |
| JavaScript, CSS, estrutura funcional de HTML, manifesto, scripts e testes | [GPL-3.0-only](LICENSE) |
| Textos originais e traduções | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logotipo, TabTab, ícones e ilustrações originais da marca | [Direitos reservados](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Vídeo de teste e gravação do guia | [Gravações de Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Confira os [créditos de terceiros](THIRD_PARTY_NOTICES.md) e o [guia para contribuir](CONTRIBUTING.md). A edição oficial é gratuita.

O [site do projeto](https://mariosantacruz.github.io/tabinet-man-extension/index.pt-br.html) é publicado por meio de GitHub Pages desde [`docs/`](docs). Ele inclui os links de instalação, a política de privacidade e os créditos da demonstração.
