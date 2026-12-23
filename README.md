# J2ME Joystick (GitHub Pages)

Interface dark-mode com **D-Pad 8 vias / Stick analógico**, botões **A/B/X/Y**, softkeys **L/R**, gaveta **123**, editor visual (tamanho, opacidade, mostrar/ocultar botões, remapeamento de teclas) e backup `.json` pronta para hospedar no **GitHub Pages**.

## Como rodar jogos `.jar` de verdade

Este repositório fornece o **shell do controle joystick**. Para executar o bytecode Java `.jar` no navegador, coloque um emulador J2ME web dentro da pasta `core/`:

1. Baixe ou faça fork de um destes motores abertos:
   - **freej2me-web** (CheerpJ, suporta 3D M3G e MIDI): https://github.com/zb3/freej2me-web
   - **j2me-web** (JavaScript/WASM): https://github.com/MyHoldFast/j2me-web
2. Copie os arquivos web do emulador para dentro de `core/` neste repositório (por exemplo, `core/run.html` ou `core/index.html`).
3. (Opcional recomendado) Adicione esta linha antes de `</body>` no HTML do emulador:
   ```html
   <script src="../core-bridge.js"></script>
   ```
4. Suba tudo no seu repositório GitHub e ative **Settings → Pages → Branch: `main` / Root**.

Ao abrir no navegador, o `index.html` detecta automaticamente `./core/run.html` ou `./core/index.html` e conecta os botões do joystick ao emulador na mesma origem. Os saves (RMS) ficam gravados no **IndexedDB** do seu navegador.

## Arquivos incluídos

- `index.html` — Interface principal com joystick, modo Demo e leitor de `MANIFEST.MF`.
- `core-bridge.js` — Script ponte para o emulador receber eventos via `postMessage`.
- `manifest.json` e `icon.svg` — Suporte para instalar como PWA no celular.
- `.nojekyll` — Desativa processamento Jekyll no GitHub Pages.
- `core/LEIA-ME.txt` — Lembrete da pasta do emulador.
