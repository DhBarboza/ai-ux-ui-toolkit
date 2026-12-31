# Tasks

## 1. Setup e Dependências

- [x] 1.1 Instalar `class-validator` e `class-transformer` no `package.json` raiz e verificar que `npm ls class-validator class-transformer` resolve sem erros.
- [x] 1.2 Validar o contrato `SpeakerDTO` em `shared-types/src/lib/speaker.dto.ts` e garantir sua exportação em `shared-types/src/index.ts`, verificando com `npx nx test shared-types` e `npx nx build shared-types` (ou typecheck).

## 2. Backend NestJS (`api`) e Testes Unitários com Jest

- [x] 2.1 Criar `CreateSpeakerDto` em `api/src/app/cfp/dto/create-speaker.dto.ts` implementando `Omit<SpeakerDTO, 'id'>` (importado de `@projeto-cfp/shared-types`) com decorators estritos do `class-validator` (`@IsString()`, `@IsNotEmpty()`, `@IsEmail()`, `@IsBoolean()`) e verificar compilação TypeScript sem erros.
- [x] 2.2 Criar `CfpService` (`api/src/app/cfp/cfp.service.ts`), `CfpController` (`api/src/app/cfp/cfp.controller.ts` com `@Post()` usando `@Body() dto: CreateSpeakerDto` e `@Get()`) e `CfpModule` (`api/src/app/cfp/cfp.module.ts`), registrando `CfpModule` em `api/src/app/app.module.ts` e habilitando `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`; verificar que `npx nx build api` conclui com sucesso.
- [x] 2.3 Criar testes unitários em Jest (`api/src/app/cfp/cfp.controller.spec.ts` e `api/src/app/cfp/cfp.service.spec.ts`) validando criação de `SpeakerDTO` válido e garantindo que payloads inválidos (campos vazios/ausentes, e-mail inválido, `isGDE` não booleano e propriedades extras não permitidas) sejam rejeitados com `400 Bad Request` (`BadRequestException` via `ValidationPipe`); verificar passando `npx nx test api`.

## 3. Frontend Angular (`frontend`), WAI-ARIA e Testes Unitários com Jest

- [ ] 3.1 Configurar `provideHttpClient()` em `frontend/src/app/app.config.ts` e criar `CfpService` em `frontend/src/app/cfp/cfp.service.ts` consumindo `SpeakerDTO` de `@projeto-cfp/shared-types` para enviar `POST /api/cfp`; verificar compilação sem erros.
- [ ] 3.2 Criar o Standalone Component `CfpSubmissionComponent` (`frontend/src/app/cfp/cfp-submission.component.ts` e template/estilos associados) usando exclusivamente Angular Signals (`signal`, `computed`) para estado inicial (`name: ''`, `email: ''`, `talkTitle: ''`, `isGDE: false`, `isSubmitting: false`) e bloqueio do botão de envio quando inválido ou em submissão, com atributos WAI-ARIA completos (`<label for>`, `aria-required`, `aria-invalid`, `aria-describedby`, `role="alert"` / `aria-live="polite"`, `aria-busy`), registrando a rota em `frontend/src/app/app.routes.ts`; verificar com `npx nx build frontend`.
- [ ] 3.3 Configurar Jest para o projeto `frontend` (`frontend/jest.config.cts` e integração no `frontend/project.json`) e criar `frontend/src/app/cfp/cfp-submission.component.spec.ts` validando o estado inicial dos Signals e o bloqueio do botão de envio (`disabled` quando inicial/inválido ou em submissão, habilitado quando válido) além dos atributos WAI-ARIA; verificar executando a suíte Jest do `frontend` com sucesso.

## 4. Verificação Integrada

- [ ] 4.1 Executar lint e testes em todos os projetos afetados (`npx nx lint api`, `npx nx lint frontend`, `npx nx test api`, `npx nx test frontend`) e confirmar 100% de aprovação sem regressões.
