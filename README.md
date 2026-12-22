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

Informe o nome de um participante e confirme a presença. A lista passa a permitir a remoção do registro.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Campo de participante | Presença confirmada |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Campo de participante"> | <img src="docs/fluxo/2.png" width="310" alt="Presença confirmada"> |
<!-- /fluxo -->
