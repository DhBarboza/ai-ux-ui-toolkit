# Spec Delta

## Purpose

Permitir a submissão e validação de propostas de palestras (Call for Papers) com contrato compartilhado (`SpeakerDTO`), validação estrita na API e formulário acessível no frontend.

## ADDED Requirements

### Requirement: Contrato compartilhado de submissão de palestrante
O sistema SHALL utilizar o contrato `SpeakerDTO` (`id`, `name`, `email`, `talkTitle`, `isGDE`) exportado por `@projeto-cfp/shared-types` tanto no frontend quanto no backend.

#### Scenario: Submissão retorna o contrato completo
- **WHEN** uma proposta válida (`name`, `email`, `talkTitle`, `isGDE`) é submetida
- **THEN** a API responde com status `201 Created` e um objeto aderente a `SpeakerDTO` contendo `id` gerado no servidor e os campos enviados

### Requirement: Validação estrita do payload de submissão na API
O endpoint `POST /api/cfp` SHALL validar estritamente o corpo da requisição, rejeitando campos ausentes, tipos inválidos, e-mails malformados e propriedades não permitidas com status `400 Bad Request`.

#### Scenario: Payload válido é aceito
- **WHEN** `POST /api/cfp` recebe `{ "name": "Ana Silva", "email": "ana@example.com", "talkTitle": "Angular Signals na Prática", "isGDE": true }`
- **THEN** a requisição é aceita e retorna `201 Created` com o `SpeakerDTO` criado

#### Scenario: Campos obrigatórios ausentes ou vazios são rejeitados
- **WHEN** `POST /api/cfp` recebe um payload sem `name`, `email` ou `talkTitle`, ou com strings vazias
- **THEN** a API rejeita a requisição com status `400 Bad Request`

#### Scenario: E-mail inválido ou tipo incorreto é rejeitado
- **WHEN** `POST /api/cfp` recebe `email` em formato inválido ou `isGDE` que não seja booleano
- **THEN** a API rejeita a requisição com status `400 Bad Request`

#### Scenario: Propriedades extras não permitidas são rejeitadas
- **WHEN** `POST /api/cfp` recebe propriedades desconhecidas além das definidas no contrato de entrada
- **THEN** a API rejeita a requisição com status `400 Bad Request`

### Requirement: Formulário de submissão com estado reativo e bloqueio de envio
O formulário de CFP SHALL inicializar seu estado com valores padrão vazios (`name: ''`, `email: ''`, `talkTitle: ''`, `isGDE: false`) e SHALL manter o botão de envio bloqueado (`disabled`) sempre que os dados obrigatórios forem inválidos ou uma submissão estiver em andamento.

#### Scenario: Estado inicial bloqueia o botão de envio
- **WHEN** o componente de submissão é inicializado sem interação do usuário
- **THEN** os campos iniciam vazios (`isGDE` como `false`) e o botão de envio permanece desabilitado

#### Scenario: Preenchimento válido habilita o envio
- **WHEN** o usuário preenche `name`, `email` válido e `talkTitle` não vazio
- **THEN** o botão de envio é habilitado

#### Scenario: Submissão em andamento bloqueia reenvio
- **WHEN** o usuário submete o formulário válido e a requisição HTTP está pendente
- **THEN** o botão de envio fica desabilitado até a conclusão da requisição

### Requirement: Acessibilidade WAI-ARIA no formulário de CFP
O formulário de CFP SHALL expor semântica e atributos WAI-ARIA para leitores de tela, associando rótulos, estados de erro e feedbacks dinâmicos de status.

#### Scenario: Campos inválidos expõem estado de erro acessível
- **WHEN** um campo obrigatório é tocado e está inválido
- **THEN** o controle exibe `aria-invalid="true"`, referencia a mensagem de erro via `aria-describedby` e a mensagem é anunciada em região `aria-live`

#### Scenario: Estado de submissão e confirmação são anunciados
- **WHEN** o formulário está sendo enviado ou conclui com sucesso/erro
- **THEN** o formulário/botão indica `aria-busy` durante o envio e o resultado é anunciado em região com `role="status"` ou `role="alert"`
