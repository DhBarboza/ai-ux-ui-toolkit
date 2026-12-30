# Proposal

## Why

O projeto precisa de um módulo completo de submissão de palestras (Call for Papers - CFP) para que palestrantes possam enviar propostas de palestras de forma acessível e validada, garantindo consistência de contrato entre frontend e backend desde a concepção.

## What Changes

- **Contrato Compartilhado (`shared-types`)**: Reutilizar e, se necessário, complementar o contrato `SpeakerDTO` já existente em `shared-types/src/lib/speaker.dto.ts` (exportado por `@projeto-cfp/shared-types`), garantindo tipagem única entre frontend e backend.
- **Backend NestJS (`api`)**: Criar o módulo CFP (`CfpModule`, `CfpController`, `CfpService` e DTO de entrada validado) exposto sob o prefixo global `/api` (ex.: `POST /api/cfp` e `GET /api/cfp`), utilizando `@Body()` com validação estrita via `class-validator` (`ValidationPipe` com `whitelist: true` e `forbidNonWhitelisted: true`) retornando `400 Bad Request` para payloads inválidos.
- **Frontend Angular (`frontend`)**: Criar o módulo/feature de submissão de palestras com Standalone Components, gerenciamento reativo de estado baseado exclusivamente em Angular Signals (`signal`, `computed`), integração HTTP com `/api/cfp`, bloqueio do botão de envio enquanto o formulário estiver inválido ou em submissão, e conformidade estrita com WAI-ARIA (labels associados, `aria-invalid`, `aria-describedby`, `aria-live` para mensagens de erro e status, e `aria-busy` durante o envio).
- **Testes Unitários**: Incluir cobertura obrigatória de testes unitários para backend (rejeição `400 Bad Request` em payloads inválidos) e frontend (estado inicial dos Signals e bloqueio do botão de envio).

> [!NOTE]
> A solicitação original mencionava `apps/frontend` e `apps/api`; no repositório atual (Nx), os projetos residem na raiz em `frontend/`, `api/` e `shared-types/`. Todo o planejamento respeita a estrutura real do workspace.

## Capabilities

### New Capabilities

- `cfp-submission`: Fluxo completo de submissão de palestras (Call for Papers), cobrindo o contrato `SpeakerDTO`, validação estrita de entrada na API NestJS, formulário acessível (WAI-ARIA) com estado reativo via Signals no Angular e testes unitários correspondentes.

### Modified Capabilities

<!-- Nenhuma capability existente em openspec/specs/ é alterada. -->

## Impact

- **Código afetado**:
  - `shared-types/src/lib/speaker.dto.ts` (consumido por `api` e `frontend` via `@projeto-cfp/shared-types`)
  - `api/src/app/` (novo `CfpModule` e configuração de `ValidationPipe`)
  - `frontend/src/app/` (novos Standalone Components/Services de CFP, `app.config.ts` com `provideHttpClient`, e `app.routes.ts`)
- **Dependências**:
  - Adição de `class-validator` e `class-transformer` no `package.json` raiz para validação estrita no NestJS.
- **Testes**:
  - `api/` utiliza Jest (`api/jest.config.cts`).
  - `frontend/` utiliza `@angular/build:unit-test` (`vitest/globals` em `frontend/tsconfig.spec.json`); o plano prevê alinhamento/configuração para atender à exigência de testes unitários com Jest ou compatibilidade equivalente documentada em `design.md`.
