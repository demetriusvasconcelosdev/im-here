# I’m Here

Check in attendees and reject duplicate names on the event list.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Single event attendance list. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes attendance rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Informe o nome e confirme a presença. Adicione uma segunda pessoa e confira a contagem e os controles de remoção individuais.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Sem participantes | Primeira presença | Duas presenças |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Sem participantes"> | <img src="docs/fluxo/2.png" width="310" alt="Primeira presença"> | <img src="docs/fluxo/3.png" width="310" alt="Duas presenças"> |
<!-- /fluxo -->
