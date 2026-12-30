# Design

## Context

Veja [proposal.md](./proposal.md) para motivação e escopo.

Estado atual do workspace Nx inspecionado:
- **Estrutura de pastas**: Os projetos residem na raiz do monorepo em `frontend/` (Angular, `@angular/core` ~22.3.0), `api/` (NestJS `^12.0.0`) e `shared-types/` (biblioteca TypeScript mapeada em `tsconfig.base.json` como `@projeto-cfp/shared-types`).
- **Contrato existente**: `shared-types/src/lib/speaker.dto.ts` já exporta a interface `SpeakerDTO` (`id: string`, `name: string`, `email: string`, `talkTitle: string`, `isGDE: boolean`).
- **Backend atual**: `api/src/main.ts` configura o prefixo global `'api'`, sem `ValidationPipe` global nem dependências `class-validator` / `class-transformer` instaladas no `package.json`.
- **Frontend atual**: `frontend/src/app/app.config.ts` configura `provideRouter(appRoutes)` sem `provideHttpClient()`. O arquivo `frontend/proxy.conf.json` já redireciona `/api` para `http://localhost:3000`.
- **Testes atuais**: `api/` utiliza Jest (`api/jest.config.cts`). `frontend/` utiliza `@angular/build:unit-test` com `vitest/globals` em `frontend/tsconfig.spec.json`.

## Goals / Non-Goals

**Goals:**
- Garantir contrato único entre `frontend`, `api` e `shared-types` através de `SpeakerDTO`.
- Implementar validação estrita no NestJS (`@Body()` + `class-validator` + `ValidationPipe`) rejeitando payloads inválidos com `400 Bad Request`.
- Implementar formulário Angular usando exclusivamente Standalone Components, Signals (`signal`, `computed`) e atributos WAI-ARIA.
- Garantir testes unitários com Jest para backend (validação `400 Bad Request`) e frontend (estado inicial dos Signals e bloqueio do botão de envio).

**Non-Goals:**
- Persistência em banco de dados real (será usado armazenamento em memória no `CfpService`).
- Autenticação/autorização de palestrantes ou fluxo de revisão/aprovação de palestras.

## Decisions

### 1. Contrato e DTO de Validação (`shared-types` e `api`)
- **Decisão**: Manter `SpeakerDTO` em `shared-types/src/lib/speaker.dto.ts` como interface pura (sem acoplamento de decorators no pacote compartilhado) e criar `CreateSpeakerDto` em `api/src/app/cfp/dto/create-speaker.dto.ts` implementando `Omit<SpeakerDTO, 'id'>` com decorators do `class-validator` (`@IsString()`, `@IsNotEmpty()`, `@IsEmail()`, `@IsBoolean()`).
- **Alternativa considerada**: Colocar decorators `class-validator` diretamente em `shared-types`. Rejeitada para evitar vazar dependências de backend (`class-validator`, `reflect-metadata`) para o bundle do Angular.

### 2. Validação Estrita no NestJS (`api`)
- **Decisão**: Criar `CfpModule`, `CfpController` (`POST /api/cfp` usando `@Body() dto: CreateSpeakerDto`, `GET /api/cfp`) e `CfpService` (armazenamento em memória + `crypto.randomUUID()` para `id`). Aplicar `ValidationPipe` com `{ whitelist: true, forbidNonWhitelisted: true, transform: true }` no `CfpController` (ou globalmente em `main.ts` e explicitamente no setup de testes).
- **Alternativa considerada**: Validação manual no controller/service. Rejeitada pela regra arquitetural estrita de usar `@Body()` com `class-validator`.

### 3. Gestão de Estado com Signals e WAI-ARIA (`frontend`)
- **Decisão**: Criar um Standalone Component `CfpSubmissionComponent` (em `frontend/src/app/cfp/`) e `CfpService` (usando `HttpClient` via `inject(HttpClient)`). Todo o estado do formulário (`name`, `email`, `talkTitle`, `isGDE`, `touched`, `isSubmitting`, `submitError`, `submittedSpeaker`) será gerenciado via `signal()` e regras derivadas (`errors`, `isFormValid`, `isSubmitDisabled`) via `computed()`.
- **Acessibilidade**: Cada campo terá `<label for>`, `aria-required="true"`, `aria-invalid`, `aria-describedby` apontando para o container de erro correspondente, além de região `aria-live="polite"` / `role="alert"` para erros e `aria-busy` no formulário/botão durante o envio.
- **Alternativa considerada**: Reactive Forms (`FormGroup`) sem Signals. Rejeitada pela diretriz obrigatória de usar Signals para gestão de estado.

### 4. Estratégia de Testes Unitários com Jest
- **Decisão**:
  - No `api/`: Utilizar o setup Jest existente (`api/jest.config.cts`) com `Test.createTestingModule` + `ValidationPipe` (ou `INestApplication` / invocação direta do pipe) para validar que payloads inválidos são rejeitados com `400 Bad Request` (`BadRequestException`).
  - No `frontend/`: Como `frontend/` atualmente usa `@angular/build:unit-test` (`vitest/globals`), adicionar configuração Jest dedicada para o `frontend` (ex.: `jest-preset-angular` ou `@nx/jest` com `frontend/jest.config.cts` e target `test-jest` ou atualização do target `test`) para executar os testes `.spec.ts` com Jest, validando o estado inicial dos Signals e o bloqueio do botão de envio (`disabled`).
- **Alternativa considerada**: Manter apenas Vitest no `frontend`. Rejeitada porque o requisito pede explicitamente testes com Jest no plano.

## Risks / Trade-offs

- **[Compatibilidade Jest + Angular 22 / Zoneless]** → Mitigação: Configurar `jest-preset-angular` (ou `ts-jest` + `jsdom`) compatível com a versão do Angular instalada no `package.json` (`~22.3.0`) e validar com `npx nx test frontend` / `npx jest` durante a implementação.
- **[Dependências `class-validator` e `class-transformer` ausentes]** → Mitigação: Instalar explicitamente antes da implementação da API e incluir na primeira etapa de `tasks.md`.
- **[Divergência de caminho `apps/` vs raiz]** → Mitigação: Documentado no `proposal.md` e refletido nos caminhos reais (`frontend/`, `api/`, `shared-types/`) em `tasks.md`.
