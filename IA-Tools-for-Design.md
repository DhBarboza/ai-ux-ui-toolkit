# Ferramentas de IA para Design (UI/UX)

## 🎯 Objetivos de Engenharia

- **Rubber Ducking Estruturado:** Utilizar o Google AI Studio para "estressar" requisitos, identificando falhas na lógica de negócio e _edge cases_ (casos de borda) esquecidos.
- **Diagramação Automatizada:** Converter especificações funcionais em fluxos lógicos visuais utilizando **Mermaid.js**.
- **Data Discovery:** Criar **Structured Prompts (JSON)** para sanitizar e analisar grandes volumes de feedback de utilizadores.
- **Engenharia de Prompt:** Dominar o controlo de _Temperature_ e _Safety Settings_ para garantir saídas determinísticas.

---

## 🛠️ Stack Tecnológica

- **Engine:** Google Gemini (1.5 Pro / Flash) via [Google AI Studio](https://aistudio.google.com/)
- **Notação:** [Mermaid.js](https://mermaid.js.org/) para diagramas de fluxo.
- **Padrão de Prompt:** JSON Prompts (Foco em _System Instructions_ e _Few-Shot_).

---

# Projeto - 1

[Pasta do Projeto-1](/05-AI-Tools-for-UI-UX/01-Projeto)

## REFINAMENTO DE REQUISITOS E EDGE CASES

Primeiro passo e desenhar o passo a passo da jornada do usuário.
Aqui, a IA atua como uma camada de **Refinamento Técnico** e **Redução de Variabilidade** antes de qualquer implementação de código.

### 1º Step:

Configurar o System Instructions

[System Instructions](/05-AI-Tools-for-UI-UX/01-Projeto/system-instructions.md)

### 2º Step:

Executar o prompt [briefing](/05-AI-Tools-for-UI-UX/01-Projeto/Briefing.md) no /chat

### 3º Step:

`Output` Salvo em [Refinamento](/05-AI-Tools-for-UI-UX/01-Projeto/Refinamento.md)

## DESIGN DE FLUXOS LÓGICOS E DIAGRAMAÇÃO

Ferramenta: Mermaid é uma ferramenta que permite criar diagramas e fluxogramas utilizando código de texto, sem precisar desenhar manualmente. Com uma sintaxe simples, é possível representar processos, arquiteturas de software, integrações entre sistemas, fluxos de dados, bancos de dados e cronogramas. É muito utilizada na documentação técnica e pode ser integrada ao GitHub, Azure DevOps, VS Code, Notion e arquivos Markdown, facilitando a criação, manutenção e versionamento de diagramas junto ao código dos projetos.

[Mermaid](https://mermaid.js.org/)

### Step:

Executar o prompt estuturado
[Diagram Generator](/05-AI-Tools-for-UI-UX/01-Projeto/Prompts/2-Diagram-Generator.md)

Resultado em `05-AI-Tools-for-UI-UX/01-Projeto/Prompts/2-Diagram/output.md`

O diagrama é focado na jornada do usuário

## REFINAMENTO DE UX WRITING E COMUNICAÇÃO TÉCNICA

### Perfil:

Alterar o System instructions para em perfil de [UX Writer](/01-Projeto/System-Instructions/2-UX-Writer.md)

### Prompt

#### Input

Executar o prompt [UX Writer](/01-Projeto/Prompts/3-UX/Ux-Writer.md)

#### Output

Analisar o retorno em `.json` das messagens de trataivas de acordo com o fluxograma

## PREPARAÇÃO E SANITIZAÇÃO DE DATASETS

[Dataset](/dataset-feedbacks.json)

### Perfil:

[Sanitizador de Dados](/01-Projeto/System-Instructions/3-Sanitizador-de-Dados.md)

### Prompt:

#### Input:

[Dataset](/01-Projeto/Prompts/4-Data-Sanitizer/dataset-feedbacks.json)

#### Output:

[Sanitized-Dataset](/01-Projeto/Prompts/4-Data-Sanitizer/sanitized-feedback.json)

## LABORATÓRIO: STRUCTURED PROMPTS NO AI STUDIO

Utilizar os dados limpos da etapa anterior para transforma-los em tickets ou stories (requisitos)

### Configurar Perfil

Adicionar o system instructions [Product Management](/01-Projeto/System-Instructions/4-Product-Management.md)

### Prompt

- Input: [Prompt](/01-Projeto/Prompts/5-Product-Management/Input.md)
- Output: [backlogs](/01-Projeto/Prompts/5-Product-Management/backlogs.json)

## PROMPT AS CODE & INTEGRAÇÃO

Adicionar tratativas de prompts como código, salvar os prompts e documenta-los para ser utilizado nos projetos, e tudo que é gerado deve ser guardado como código

Armazene todos os prompts utilizados em um repositório [System instructions](/01-Projeto/System-Instructions/)

### Prompt

- Input: [Prompt](/01-Projeto/Prompts/6-Generate-Documentation/generate-readme.md)
- Output: [Readme](/01-Projeto/README.md)

# Projeto - 2

Desenvolvimento AI First (Frontend)

## SETUP ANGULAR E MCP

- Executar no terminal:

```bash
npx @angular/cli new my-app --style css --routing true
```

### Prompt:

Criar um layout base em Angular 21 com menu lateral e a rota `/pix`, contendo o componente standalone `PixTransferComponent` com um formulário de transferência (Chave Pix, Valor, Data de Agendamento e botão Confirmar) gerenciado por Signals, usando apenas HTML puro, sem classes CSS ou estilos inline: [Prompt](/02-Projeto/prompt/1-angular21-layout-pix-form.md)

## CRIAÇÃO DE TOKENS, ESTILIZAÇÃO

### **Design System e Design Tokens**

O desenvolvimento de uma interface consistente começa pela definição de um padrão visual, conhecido como **Design System**.

O Design System é um conjunto de diretrizes que estabelece a identidade visual e os padrões de experiência do usuário (UX) de um produto. Ele pode contemplar desde componentes completos, como formulários, botões e menus, até definições mais básicas, como cores, tipografia, espaçamentos e estilos.

Dentro desse contexto, temos os **Design Tokens**, que representam as menores unidades do sistema de design. Eles permitem centralizar e padronizar propriedades visuais, como:

- **Cores:** primária, secundária, destaque, textos e estados de erro.
- **Tipografia:** famílias de fontes, tamanhos e pesos.
- **Espaçamentos:** margens, preenchimentos e distâncias entre elementos.
- **Elementos visuais:** bordas, sombras, raios e outros atributos.

> **Atenção:** não confunda Design Tokens com tokens utilizados em LLMs (Large Language Models). Apesar de compartilharem o mesmo termo, são conceitos diferentes. Neste contexto, Design Tokens estão relacionados à padronização visual e à experiência do usuário.

### **Definição do briefing**

Para iniciar a construção do nosso Design System, vamos simular o recebimento de um briefing elaborado pelo Product Owner (PO), stakeholders ou demais responsáveis pelo produto.

Esse briefing servirá como referência para identificar os requisitos visuais e transformá-los em definições concretas de design.

[Briefing](/02-Projeto/briefing/branding-briefing.txt)

### **Implementação com auxílio de agentes de IA**

Com o briefing definido, utilizaremos agentes de IA para auxiliar na interpretação dos requisitos e na construção do Design System.

A proposta é utilizar essas definições como base para estruturar os tokens de design em CSS, centralizando as propriedades visuais e facilitando sua reutilização e manutenção ao longo do desenvolvimento.

Dessa forma, o CSS será utilizado para estabelecer uma identidade visual consistente, contemplando os modos claro e escuro e os padrões de cores e tipografia definidos no briefing.

### Prompt

#### 1

##### Input:

```md
Atuando com base no arquivo @prompt/2-Design-token-generator.md , leia o conteúdo do @briefing/branding-briefing.txt e escreva o código gerado diretamente dentro do seletor :root no arquivo @src/style.css.
```

##### Output:

```md
- 02-Projeto/src/styles.css
```

#### 2

##### Input:

```md
(Use o MCP angular-cli)

Estilize a nossa estrutura de navegação no @app.html e o nosso formulário no @pix-transfer.html. IMPORTANTE: você está PROIBIDO de usar cores hexadecimais absolutas. Você deve OBRIGATORIAMENTE consumir as variáveis que criou no @src/styles.css usando a função var(). Além disso, separe o template do componente pix transfer em seu próprio html e a rota base da aplicação deve ser esse.
```

##### Output:

```md
- 02-Projeto/src/app/app.css
- 02-Projeto/src/app/app.html
- 02-Projeto/src/app/app.routes.ts
- 02-Projeto/src/app/app.spec.ts
- 02-Projeto/src/app/app.ts
- 02-Projeto/src/app/pix-transfer/pix-transfer.html
- 02-Projeto/src/app/pix-transfer/pix-transfer.ts
- 02-Projeto/src/styles.css
- 02-Projeto/briefing/branding-briefing.txt
- 02-Projeto/briefing/figma-specs.txt
- 02-Projeto/briefing/google-stitch.txt
- 02-Projeto/prompt/2-Design-token-generator.md
- 02-Projeto/src/app/pix-transfer/pix-transfer.css
```

## GERAÇÃO DE COMPONENTES ACESSÍVEIS

### 1. Desenvolvimento de componentes acessíveis

Será desenvolvido um componente de modal de erro, aplicando boas práticas de acessibilidade para facilitar a utilização da aplicação por pessoas com necessidades específicas.

Entre as implementações, destacam-se:

- **Propriedades ARIA:** utilização de atributos que permitem aos leitores de tela interpretar e comunicar com maior precisão os elementos da interface.
- **Navegação por teclado:** implementação do fechamento do modal por meio da tecla `ESC`.
- **Experiência inclusiva:** melhoria da navegação e interação para pessoas com deficiência visual ou que dependem de recursos de acessibilidade.

### 2. Engenharia de Prompts (System Prompt)

Será criado um novo **System Prompt** para utilização em um agente de Inteligência Artificial baseado em AutoGPT.

O objetivo é estabelecer instruções que orientem o comportamento do agente, garantindo maior consistência e previsibilidade nas respostas e execuções.

Também será apresentado o conceito de **Prompt Garden**, uma biblioteca colaborativa de prompts utilizados e validados pela equipe.

Essa abordagem permite:

- Compartilhar prompts eficientes entre os integrantes da equipe.
- Reutilizar instruções previamente validadas.
- Padronizar o comportamento dos agentes de IA.
- Aumentar a produtividade e a qualidade das entregas.
- Promover a colaboração e o compartilhamento de conhecimento.

### Prompt:

#### Input:

```md
Atuando com base nas regras do arquivo @prompt/3-a11y-component-generator.md, crie um Standalone Component Angular chamado 'ErrorModal'. Ele deve receber @Input de 'title' e 'message'. O usuário pode fechá-lo clicando no botão ou na tecla ESC. Para o estilo, leia e consuma APENAS as variáveis do nosso arquivo @src/styles.css.
```

#### Output:

```md
- 02-Projeto/src/app/error-modal
```

#### Input:

```md
(Use o MCP angular-cli)

Excelente. Agora, integre o [error-modal.ts](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/error-modal/error-modal.ts) dentro da nossa tela principal [pix-transfer.ts](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/pix-transfer/pix-transfer.ts) Crie uma regra de negócio no botão de confirmar usando Signals: se o usuário tentar transferir um valor MAIOR que R$ 5000, exiba o ErrorModal com o título 'Limite Excedido' e a mensagem 'Para sua segurança, transferências Pix acima de R$ 5.000,00 precisam ser aprovadas pelo gerente.' Use a nova sintaxe de @if do Angular no template para controlar a exibição.
```

#### Output:

```md
- 02-Projeto/src/app/pix-transfer/pix-transfer.html
- 02-Projeto/src/app/pix-transfer/pix-transfer.ts
```

## CRIANDO INTERFACES UTILIZANDO O STITCH

[Google Stitch](https://stitch.google.com/)

O **Google Stitch** é uma ferramenta de inteligência artificial especializada na criação e prototipação de interfaces gráficas (UI) por meio de prompts em linguagem natural.

A ferramenta permite criar, modificar e testar diferentes possibilidades de interfaces, facilitando a exploração de soluções visuais e a construção de protótipos.

### Principais conceitos

- **Geração de interfaces por IA:** criação de interfaces a partir de descrições textuais (prompts).
- **Prototipação rápida:** possibilidade de experimentar diferentes layouts, componentes e estilos visuais.
- **Iteração e refinamento:** permite modificar e aprimorar interfaces conforme as necessidades do projeto.
- **Independência tecnológica:** os conceitos aprendidos podem ser aplicados em outras ferramentas de geração de interfaces, como Lovable e similares.

### Fluxo de desenvolvimento

O processo de criação e integração das interfaces seguirá as seguintes etapas:

1. **Criação da interface:** utilização do Google Stitch para gerar a interface gráfica por meio de prompts.
2. **Refatoração:** utilização do Antigravity para analisar, adaptar e refatorar o código.
3. **Integração:** incorporação da interface à aplicação desenvolvida no módulo.

### Aplicação prática

Desenvolveremos uma interface de **comprovante de pagamento Pix**, utilizando o Google Stitch para gerar a proposta visual e o Antigravity para realizar os ajustes necessários e integrá-la à aplicação.

#### Prompt (No Google Stitch):

##### Input:

```md
Crie uma tela web desktop para um 'Comprovante de Transferência Pix' de sucesso. O design deve ser moderno, clean e minimalista, pensado para monitores largos. O conteúdo deve estar em um card centralizado com sombra suave. Preciso dos seguintes elementos dentro do card: um ícone grande de 'check' de sucesso no topo, o valor R$ 150,00 em destaque, o nome do recebedor 'Douglas', a data e hora, e um botão largo no rodapé escrito 'Voltar ao Início'. Use tons de azul escuro e verde neon para os destaques.
```

##### Output:

- [Modelo-1](./model-ui/1-Google-Stitich.html)

---

##### Input:

```md
Atuando com base no arquivo [4-Stitch-code-refactor.md](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/prompt/4-Stitch-code-refactor.md), refatore o conteúdo dos arquivos [1-Google-Stitich.html](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/model-ui/1-Google-Stitich.html). Crie o novo componente Angular completo, consumindo os tokens do @src/styles.css e importe os ícones do @material-symbols-outlined.
```

##### Output:

- 02-Projeto/src/app/pix-receipt

##### Input:

```md
Integre o [pix-receipt.ts](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/pix-receipt/pix-receipt.ts) na nossa tela principal [pix-transfer.ts](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/pix-transfer/pix-transfer.ts). Siga rigorosamente a documentação oficial do Angular (versão 21) para aplicar as melhores práticas. Atualize a regra no botão de confirmar: se o valor for válido e menor ou igual a 5000, o formulário de transferência deve sumir e o PixReceiptComponent deve ser renderizado, recebendo os dados via @Input. Use a sintaxe moderna de control flow (@if / @else) documentada pelo Angular no template para alternar entre as telas.
```

##### Output:

- 02-Projeto/src/app/pix-transfer/pix-transfer.ts
- 02-Projeto/src/app/pix-transfer/pix-transfer.html
- 02-Projeto/src/app/pix-transfer/pix-transfer.spec.ts
- 02-Projeto/angular.json

## CRIANDO INTERFACES A PARTIR DO FIGMA

Exploramos uma abordagem alternativa para a criação de interfaces e jornadas digitais, utilizando como referência o processo de _handoff_ entre as equipes de UX/UI e desenvolvimento.

Em grandes empresas, é comum que, após a conclusão das etapas de pesquisa, prototipação e validação, a equipe de UX/UI disponibilize as especificações visuais da solução para os desenvolvedores, geralmente por meio do Figma.

### Objetivo

Simular um fluxo de desenvolvimento baseado em um handoff de design, utilizando uma interface criada no Figma como referência para gerar componentes que possam ser incorporados à jornada da aplicação.

Utilizamos o **Antigravity** como ferramenta de apoio, embora outras ferramentas com recursos semelhantes também possam ser utilizadas.

### Abordagem

O processo consiste em utilizar os elementos disponibilizados pela equipe de UX/UI, como:

- Layout e estrutura visual da interface;
- Imagens e elementos gráficos;
- Regras e especificações do Figma;
- Tokens de design;
- Padrões visuais e identidade da aplicação.

A partir dessas referências, transformaremos o design em componentes de interface, buscando preservar a fidelidade visual ao protótipo original e garantir a consistência com o estilo e os padrões já estabelecidos na aplicação.

### Resultado esperado

Ao final, teremos uma interface construída a partir de uma referência visual do Figma, integrada à jornada da aplicação e alinhada ao seu sistema de design, respeitando os tokens, componentes e padrões visuais definidos.

#### Imagem de referência exportado do Figma

![Extrato PIX](./02-Projeto/figma-images/extrato-pix.png)

Spec do figma:

[SPEC](./02-Projeto/figma-images/figma-specs.txt)

#### 1 - Prompt:

##### Input:

```md
Atuando com base no arquivo [5-Figma-to-angular.md](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/prompt/5-Figma-to-angular.md), analise a imagem em anexo [extrato-pix.png](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/figma-images/extrato-pix.png) e leia as regras estruturais do [figma-specs.txt](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/figma-images/figma-specs.txt). Crie o novo componente Angular completo, garantindo a renderização visual idêntica ao Figma, mas consumindo EXCLUSIVAMENTE os nossos tokens do @src/styles.css.
```

##### Output:

- 02-Projeto/src/app/pix-history/pix-history.ts
- 02-Projeto/src/app/pix-history/pix-history.html
- 02-Projeto/src/app/pix-history/pix-history.css
- 02-Projeto/src/app/pix-history/pix-history.spec.ts
- 02-Projeto/src/app/app.routes.ts
- 02-Projeto/src/app/app.html

#### 2 - Prompt:

##### Input:

```md
Agora, configure a rota '/extrato' no arquivo [app.routes.ts](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/app.routes.ts) apontando para o recém-criado PixHistoryComponent. Depois, atualize a nossa barra de navegação lateral no [app.html](file;file:///home/atom/projects/AI_Practice/05-AI-Tools-for-UI-UX/02-Projeto/src/app/app.html), adicionando um novo link para 'Extrato' logo abaixo do link do 'Pix', usando a diretiva routerLink oficial do Angular e mantendo as classes de estilo do nosso menu.
```

##### Output:

- 05-AI-Tools-for-UI-UX/02-Projeto/src/app/app.html
- 05-AI-Tools-for-UI-UX/IA-Tools-for-Design.md

### Para executar o projeto:

- [Instruções](./02-Projeto/Run-instructions.md)

# Projeto - 3

O projeto consiste no desenvolvimento de um **gerenciador de call for papers para eventos**, utilizando ferramentas agênticas e múltiplos agentes de Inteligência Artificial ao longo de todo o ciclo de desenvolvimento.

O objetivo é aplicar boas práticas de desenvolvimento assistido por IA, contemplando tanto o **front-end quanto o back-end**, explorando a colaboração entre agentes, a organização das tarefas e a integração dessas ferramentas ao fluxo de trabalho.

### 1. Tecnologias utilizadas

A arquitetura inicial será composta pelas seguintes tecnologias:

- **Front-end:** Angular.
- **Back-end:** NestJS.
- **Gerenciamento do repositório:** Nx.
- **Estratégia de organização:** Monorepo.

O NestJS é um framework de desenvolvimento back-end baseado em JavaScript/TypeScript, enquanto o Angular será utilizado na construção da interface da aplicação.

### 2. Objetivos de aprendizagem

O foco principal está na compreensão de como integrar agentes de Inteligência Artificial ao processo de desenvolvimento de software.

Os conceitos abordados são independentes das tecnologias escolhidas para o projeto. Portanto, as mesmas práticas podem ser aplicadas em diferentes cenários, como:

- React no front-end e Python no back-end.
- Angular no front-end e Java no back-end.
- Outras combinações de tecnologias e frameworks.

Também podem ser utilizadas diferentes ferramentas de IA, como Claude e Codex, conforme a disponibilidade e as necessidades de cada ambiente de desenvolvimento.

Os principais conceitos que serão explorados incluem:

- Configuração e definição de agentes.
- Orquestração de múltiplos agentes.
- Utilização de ferramentas no fluxo de desenvolvimento.
- Organização de tarefas e responsabilidades entre agentes.
- Utilização de Worktrees para isolar ambientes de trabalho quando múltiplos agentes atuarem sobre a mesma base de código.

O objetivo é compreender a metodologia de trabalho, permitindo sua aplicação posterior em diferentes tecnologias e ferramentas.

### 3. Estratégia de arquitetura: Monorepo

A organização do projeto utilizará a abordagem **Monorepo (Monolithic Repository)**, na qual múltiplas aplicações são mantidas e gerenciadas dentro de um único repositório de código.

Nesse cenário, o front-end e o back-end serão projetos independentes, mas estarão centralizados na mesma estrutura de versionamento.

Essa abordagem permite:

- Centralizar o gerenciamento do código-fonte.
- Compartilhar configurações e dependências.
- Padronizar processos de desenvolvimento.
- Facilitar a integração entre aplicações.
- Coordenar a execução e manutenção do front-end e do back-end.

O conceito de Monorepo não é recente. Grandes empresas, como o Google, utilizam essa estratégia para centralizar e gerenciar diferentes projetos em repositórios de grande escala, contando com ferramentas próprias para lidar com sua complexidade.

### 4. Ferramenta de gerenciamento: Nx

Para implementar a estratégia de Monorepo, será utilizada a ferramenta **Nx**, bastante conhecida no ecossistema JavaScript e amplamente utilizada em projetos com Angular.

<https://nx.dev/>

O Nx é uma ferramenta open source, distribuída sob a licença MIT, que oferece recursos para organizar, desenvolver e gerenciar múltiplas aplicações dentro de um único repositório.

Entre seus principais recursos, destacam-se:

- Gerenciamento centralizado de aplicações.
- Integração entre projetos de front-end e back-end.
- Execução de tarefas e comandos.
- Gerenciamento de dependências.
- Otimização dos processos de build e desenvolvimento.
- Suporte à organização de projetos em larga escala.

A plataforma também disponibiliza o **Nx Cloud**, um serviço complementar que oferece recursos de cache remoto e otimização de pipelines de CI/CD, contribuindo para acelerar os processos de integração e entrega contínua.

## A FUNDAÇÃO ENTERPRISE (NX MONOREPO, MCP E EXECUÇÃO) -

### Configuração do ambiente e criação do Monorepo

#### 1.1. Instalação do Nx CLI

Instalação global do Nx para permitir a execução de comandos pelo terminal.

```bash
npm install -g nx@latest
```

- `-g`: instalação global.
- `nx@latest`: versão mais recente do Nx.

#### 1.2. Criação do workspace

Criação do Monorepo com o nome `03-Projeto`, que centralizará as aplicações.

```bash
npx create-nx-workspace@latest projeto-cfp --preset=apps --nxCloud=skip
```

```bash
cd projeto-cfp/
```

- `03-Projeto`: nome da pasta do workspace.
- `--preset=apps`: estrutura inicial voltada a aplicações.
- `--nxCloud=skip`: ignora a configuração do Nx Cloud.

**Observação:** recomenda-se manter o nome interno do pacote compatível com o padrão NPM, como `projeto-cfp`.

#### 1.3. Instalação dos plugins

Instalação dos plugins necessários para integrar Angular, NestJS e JavaScript/TypeScript ao Nx.

```bash
npm install -D @nx/angular @nx/nest @nx/js
```

- `@nx/angular`: gerenciamento de aplicações Angular.
- `@nx/nest`: gerenciamento de aplicações NestJS.
- `@nx/js`: ferramentas para projetos JavaScript e TypeScript.
- `-D`: instala como dependência de desenvolvimento.

#### 1.4. Criação da aplicação Angular

Geração do front-end da plataforma.

```bash
nx g @nx/angular:application frontend --routing=true --style=css --standalone=true --strict=true
```

**Descrição dos parâmetros:**

| Parâmetro           | Finalidade                                 |
| ------------------- | ------------------------------------------ |
| `frontend`          | Nome da aplicação.                         |
| `--routing=true`    | Habilita rotas.                            |
| `--style=css`       | Define CSS para estilização.               |
| `--standalone=true` | Utiliza componentes Standalone.            |
| `--strict=true`     | Habilita verificações rigorosas de código. |

**Interações solicitadas pelo terminal:**

- **Unit Test Runner:** `vitest-angular`
- **E2E Test Runner:** `playwright`
- **Bundler:** `esbuild`
- **SSR / SSG:** `false`

O Vitest executará os testes unitários e o Playwright será utilizado nos testes de ponta a ponta.

#### 1.5. Criação da aplicação NestJS

Geração do back-end responsável pelas regras de negócio, processamento e comunicação com o banco de dados.

```bash
nx g @nx/nest:application api --frontendProject=frontend --strict
```

**Descrição dos parâmetros:**

- `api`: nome da aplicação.
- `--frontendProject=frontend`: informa o projeto Angular associado.
- `--strict`: habilita verificações rigorosas de TypeScript.

**Interações solicitadas pelo terminal:**

- **Linter:** `eslint`
- **Unit Test Runner:** `jest`

O ESLint realiza a análise estática e padronização do código. O Jest executa os testes unitários do back-end.

#### 1.6. Resultado esperado

Monorepo configurado com duas aplicações:

- **Frontend (Angular):** interface e interação com os usuários.
- **API (NestJS):** regras de negócio e processamento das informações.

Ambas serão gerenciadas pelo Nx dentro do mesmo repositório, permitindo centralizar o desenvolvimento, a execução e os testes.

#### 1.7. Criação da biblioteca compartilhada (Shared Types)

Criação de uma biblioteca para centralizar tipos, interfaces e contratos de dados compartilhados entre o front-end e o back-end, evitando duplicidade de definições.

**Comando:**

```bash
nx g @nx/js:library shared-types --buildable
```

**Descrição dos parâmetros:**

- `@nx/js:library`: gerador de bibliotecas JavaScript/TypeScript.
- `shared-types`: nome da biblioteca.
- `--buildable`: permite compilar a biblioteca de forma independente.

**Opções selecionadas no terminal:**

| Pergunta                                                  | Opção escolhida |
| --------------------------------------------------------- | --------------- |
| Which bundler would you like to use to build the library? | `esbuild`       |
| Which linter would you like to use?                       | `eslint`        |
| Which unit test runner would you like to use?             | `jest`          |

**Resultado esperado:** biblioteca `shared-types` criada e preparada para compartilhar interfaces, tipos e estruturas de dados entre as aplicações Angular e NestJS.

#### 1.8. Execução da alicação

**Comando executado:**

```bash
nx run-many -t serve -p api frontend
```

**Descrição dos parâmetros:**

| Parâmetro           | Finalidade                                                              |
| ------------------- | ----------------------------------------------------------------------- |
| `run-many`          | Executa um determinado alvo em múltiplos projetos do monorepo.          |
| `-t` (`--targets`)  | Define o alvo que será executado. Neste caso, `serve`.                  |
| `-p` (`--projects`) | Define os projetos nos quais o alvo será executado: `api` e `frontend`. |

**Resultado esperado:**

Inicia simultaneamente os servidores de desenvolvimento das aplicações:

- **API (`api`):** aplicação back-end desenvolvida com NestJS.
- **Frontend (`frontend`):** aplicação front-end desenvolvida com Angular.

Esse comando permite executar as duas aplicações em paralelo a partir da raiz do monorepo, facilitando o desenvolvimento e os testes de integração.

#### 1.9. Configuração do MCP Server do Nx

O MCP Server do Nx permite que agentes de IA consultem informações sobre a estrutura do monorepo e interajam com os recursos do Nx por meio de ferramentas disponibilizadas pelo servidor.

**Etapas de configuração:**

1. Abrir a paleta de comandos do VS Code com `Ctrl + Shift + P`.
2. Pesquisar e selecionar `MCP Servers`.
3. Selecionar `Open Settings`.
4. Abrir a opção `View raw config`.
5. Adicionar a configuração do servidor `nx-mcp` ao arquivo de configuração:

```json
{
    "mcpServers": {
        "nx-mcp": {
            "command": "npx",
            "args": ["-y", "nx-mcp@latest", "C:/caminho/do/seu/workspace"]
        }
    }
}
```

**Parâmetros da configuração:**

| Parâmetro                     | Finalidade                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `mcpServers`                  | Define os servidores MCP configurados.                                                           |
| `nx-mcp`                      | Identificador do servidor MCP do Nx.                                                             |
| `command`                     | Comando utilizado para iniciar o servidor. Neste caso, `npx`.                                    |
| `-y`                          | Confirma automaticamente a instalação/execução do pacote solicitado pelo `npx`.                  |
| `nx-mcp@latest`               | Pacote do servidor MCP do Nx, utilizando a versão mais recente disponível.                       |
| `C:/caminho/do/seu/workspace` | Caminho absoluto da pasta raiz do monorepo. Deve ser substituído pelo caminho real do workspace. |

**Prompt utilizado para validar a integração:**

```md
Consulte o MCP do Nx para mapear nossos projetos.

Identifique a biblioteca shared-types.

Crie uma interface SpeakerDTO estrita (TypeScript) dentro dessa biblioteca. Esta interface deve conter:

- id (string)
- name (string)
- email (string)
- talkTitle (string)
- isGDE (boolean)

Não modifique absolutamente nada nos apps frontend ou api.
```

## SPEC-DRIVEN DEVELOPMENT COM OPENSPEC

Antes de iniciar o desenvolvimento das funcionalidades, será adotada a abordagem **Spec-Driven Development (SDD)**, ou Desenvolvimento Orientado a Especificações.

### Contextualização

No desenvolvimento de software com agentes de inteligência artificial, é importante evitar o uso de instruções excessivamente genéricas, como simplesmente solicitar:

> Crie um sistema de gerenciamento de eventos técnicos.

Embora os modelos de linguagem atuais sejam capazes de desenvolver funcionalidades completas de ponta a ponta, uma solicitação tão abrangente deixa muitas decisões em aberto. Isso aumenta a possibilidade de interpretações equivocadas, alucinações, implementações inconsistentes e retrabalho, além de elevar o consumo de tokens.

Uma abordagem mais eficiente consiste em dividir o desenvolvimento em etapas menores, utilizando prompts objetivos e bem estruturados, com definição de papel, regras, contexto e formato de saída.

Entretanto, para funcionalidades mais complexas, é possível ir além dos prompts individuais e utilizar o **Spec-Driven Development**.

### O que é Spec-Driven Development?

É uma abordagem de desenvolvimento na qual as especificações são elaboradas antes da implementação do código. Essas especificações orientam os agentes de IA durante o planejamento, a arquitetura, a implementação e os testes das funcionalidades.

Em geral, são utilizados documentos Markdown (`.md`) para registrar e organizar as informações necessárias ao desenvolvimento.

Entre os principais artefatos estão:

| Artefato     | Finalidade                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Requirements | Documenta os requisitos funcionais, não funcionais e as regras de negócio da funcionalidade.                             |
| Design       | Define as decisões técnicas e arquiteturais, como tecnologias, estrutura, banco de dados e estratégias de implementação. |
| Tasks        | Organiza as atividades e etapas necessárias para implementar a funcionalidade, incluindo orientações para os testes.     |

Esses documentos funcionam como uma referência para os agentes, reduzindo ambiguidades e permitindo que o desenvolvimento siga um direcionamento previamente estabelecido.

### Ferramentas disponíveis

Existem diferentes ferramentas que auxiliam na aplicação do Spec-Driven Development:

- **Spec Kit:** ferramenta open source desenvolvida pelo GitHub e sua comunidade, que auxilia na criação e organização de especificações para orientar o desenvolvimento com IA.
- **Kiro:** IDE da AWS com recursos de agentes de IA e desenvolvimento orientado a especificações.
- **OpenSpec:** ferramenta open source mantida pela comunidade, utilizada para estruturar especificações e orientar agentes de IA durante o desenvolvimento.

#### Ferramenta escolhida para o projeto

Neste projeto, será utilizada a **OpenSpec** como ferramenta de apoio ao Spec-Driven Development.

A proposta é utilizar a ferramenta em conjunto com os modelos de linguagem e agentes de IA para elaborar as especificações das funcionalidades antes de iniciar sua implementação.

Dessa forma, as especificações também passam a ser artefatos importantes do projeto, pois documentam o que foi planejado, quais decisões foram tomadas e como cada funcionalidade deve se comportar.

**Benefícios esperados:**

- Maior clareza sobre o que deve ser desenvolvido.
- Redução de ambiguidades e alucinações dos agentes.
- Melhor organização e divisão das tarefas.
- Maior consistência entre arquitetura, código e requisitos.
- Redução de retrabalho e consumo desnecessário de tokens.
- Documentação técnica que pode ser consultada e evoluída ao longo do projeto.

### 1.1. Instalação da OpenSpec

Para utilizar o Spec-Driven Development no projeto, será instalada globalmente a ferramenta OpenSpec por meio do gerenciador de pacotes NPM.

**Comando executado:**

```bash
npm install -g @fission-ai/openspec@latest
```

**Descrição dos parâmetros:**

| Parâmetro              | Finalidade                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `npm install`          | Instala um pacote por meio do gerenciador de pacotes NPM.                             |
| `-g`                   | Realiza a instalação global, permitindo utilizar a ferramenta em diferentes projetos. |
| `@fission-ai/openspec` | Identifica o pacote da ferramenta OpenSpec.                                           |
| `@latest`              | Instala a versão mais recente disponível do pacote.                                   |

### 1.2. Inicialização da OpenSpec no projeto

Após a instalação, será inicializada a estrutura de configuração da OpenSpec no projeto, integrando-a à ferramenta de desenvolvimento Antigravity.

**Comando executado:**

```bash
openspec init --tools antigravity
```

**Descrição dos parâmetros:**

| Parâmetro     | Finalidade                                                                     |
| ------------- | ------------------------------------------------------------------------------ |
| `openspec`    | Executa a interface de linha de comando da OpenSpec.                           |
| `init`        | Inicializa a estrutura e os arquivos de configuração da ferramenta no projeto. |
| `--tools`     | Define a ferramenta de desenvolvimento que será integrada à OpenSpec.          |
| `antigravity` | Identifica o Antigravity como ferramenta de integração.                        |

**Contexto da execução:**

- **Projeto:** `erp-platform`
- **Branch:** `main`
- **Ferramenta integrada:** Antigravity

**Prompt Executado:**

```plaintext
/opsx:explore Leia a estrutura atual do nosso Nx Monorepo via MCP. Verifique onde estão os apps api e frontend, e confirme a existência da biblioteca shared-types com o nosso SpeakerDTO. Apenas mapeie a topologia, não sugira código.
```

### Spec-1:

```plaintext
/opsx:new change-id: add-cfp-feature
Objetivo: Implementar o módulo de submissão de palestras (Call for Papers). Regras Estritas de Arquitetura:
Frontend: Angular 21 em apps/frontend. Uso obrigatório de Standalone Components, Signals para gestão de estado e WAI-ARIA para acessibilidade.
Backend: NestJS em apps/api. Uso de @Body() com validação estrita via class-validator.
Shared: Ambos devem consumir o contrato SpeakerDTO exportado da lib shared-types.
Qualidade (Testes Unitários Obrigatórios): O plano DEVE prever a criação de testes com Jest. O NestJS precisa de testes garantindo que payloads inválidos sejam rejeitados (400 Bad Request). O Angular precisa de testes validando o estado inicial do Signal e o bloqueio do botão de envio.
Gere os arquivos proposal.md, design.md e o tasks.md. Não escreva nenhum código de aplicação ou teste ainda.
```

### Artefatos Gerados

- [proposal.md](file:///home/atom/projects/ai-ux-ui-toolkit/03-Projeto/projeto-cfp/openspec/changes/add-cfp-feature/proposal.md): Define a motivação, o escopo da capability `cfp-submission`, o uso de `SpeakerDTO` em [speaker.dto.ts](file:///home/atom/projects/ai-ux-ui-toolkit/03-Projeto/projeto-cfp/shared-types/src/lib/speaker.dto.ts) (`@projeto-cfp/shared-types`) e o mapeamento para a estrutura real do repositório (`frontend/`, `api/` e `shared-types/`).
- [spec.md](file:///home/atom/projects/ai-ux-ui-toolkit/03-Projeto/projeto-cfp/openspec/changes/add-cfp-feature/specs/cfp-submission/spec.md): Especifica os requisitos observáveis e cenários testáveis do contrato `SpeakerDTO`, validação estrita (`400 Bad Request`), estado inicial/bloqueio do botão de envio e conformidade WAI-ARIA.
- [design.md](file:///home/atom/projects/ai-ux-ui-toolkit/03-Projeto/projeto-cfp/openspec/changes/add-cfp-feature/design.md): Detalha as decisões técnicas para `CreateSpeakerDto` com `class-validator` + `ValidationPipe` no NestJS, Standalone Component com Angular Signals e WAI-ARIA no `frontend/`, além da estratégia de testes com Jest (incluindo o ajuste necessário no `frontend/`, que atualmente usa `@angular/build:unit-test` com `vitest/globals`).
- [tasks.md](file:///home/atom/projects/ai-ux-ui-toolkit/03-Projeto/projeto-cfp/openspec/changes/add-cfp-feature/tasks.md): Lista de tarefas ordenadas por dependência, com critérios de verificação e cobertura obrigatória de testes unitários em Jest para `api/` e `frontend/`.

### Outputs:

```md
- openspec/changes/add-cfp-feature/.openspec.yaml
- openspec/changes/add-cfp-feature/design.md
- openspec/changes/add-cfp-feature/proposal.md
- openspec/changes/add-cfp-feature/specs/cfp-submission/spec.md
- openspec/changes/add-cfp-feature/tasks.md
```

## ORQUESTRAÇÃO PARALELA (ISOLAMENTO FÍSICO E OPENSPEC APPLY)

**Preparação para desenvolvimento paralelo com múltiplos agentes**

Nesta etapa, será utilizada uma abordagem mais avançada de desenvolvimento com agentes de inteligência artificial: a execução simultânea de dois agentes, responsáveis por diferentes partes da aplicação.

A proposta é dividir o desenvolvimento da funcionalidade entre:

- **Agente de Back-end:** responsável pela implementação da API, utilizando NestJS.
- **Agente de Front-end:** responsável pela implementação da interface, utilizando Angular.

Ambos os agentes trabalharão em paralelo, mas com responsabilidades e áreas de atuação distintas.

Executar múltiplos agentes simultaneamente exige organização para evitar conflitos entre alterações, sobreposição de responsabilidades e modificações indevidas nos mesmos arquivos.

Para isso, será necessário estabelecer um isolamento adequado do trabalho de cada agente, permitindo que as implementações sejam realizadas de forma independente e posteriormente integradas.

Embora nesta aula seja utilizado o Antigravity com o Gemini, essa abordagem também pode ser aplicada em outras ferramentas e agentes, como Codex e Claude, desde que ofereçam suporte à execução paralela.

Será preparada a estrutura de branches do Git.

O projeto encontra-se inicialmente na branch `main`. Entretanto, desenvolver diretamente nessa branch não é a abordagem recomendada para trabalhos colaborativos ou funcionalidades independentes.

A utilização de branches permite separar as alterações, facilitar a revisão do código e controlar a integração das implementações.

Nesta etapa, a intenção é preparar o isolamento das atividades de Front-end e Back-end, evitando que os agentes concorram diretamente pelas mesmas alterações.

**Fluxo de trabalho:**

1. Preparar uma branch para o desenvolvimento da funcionalidade.
2. Separar as atividades de Front-end e Back-end.
3. Executar os agentes em paralelo, respeitando suas respectivas responsabilidades.
4. Revisar as alterações realizadas por cada agente.
5. Integrar as implementações após as validações.

#### 1.1. Criação de Worktrees para isolamento dos agentes

Para permitir o desenvolvimento paralelo por dois agentes de IA, serão utilizados **Git Worktrees**, criando diretórios independentes vinculados a branches específicas.

**Comandos:**

```bash
git worktree add ../worktrees/cfp-api -b ai/feat-cfp-api
git worktree add ../worktrees/cfp-ui -b ai/feat-cfp-ui
```

em caso de ropistório com o ".git" em outra raiz:

```bash
git worktree add --no-checkout ../worktrees/cfp-api -b ai/feat-cfp-api
git -C ../worktrees/cfp-api sparse-checkout set 03-Projeto/projeto-cfp
git -C ../worktrees/cfp-api checkout

git worktree add --no-checkout ../worktrees/cfp-ui -b ai/feat-cfp-ui
git -C ../worktrees/cfp-ui sparse-checkout set 03-Projeto/projeto-cfp
git -C ../worktrees/cfp-ui checkout
```

**Estrutura criada:**

| Worktree  | Branch            | Responsabilidade                        |
| --------- | ----------------- | --------------------------------------- |
| `cfp-api` | `ai/feat-cfp-api` | Desenvolvimento do Back-end (NestJS).   |
| `cfp-ui`  | `ai/feat-cfp-ui`  | Desenvolvimento do Front-end (Angular). |

**Resultado:** cada agente poderá trabalhar em seu próprio diretório e branch, reduzindo a concorrência por arquivos e facilitando a integração posterior das implementações.

### API:

#### Spec:

```plaintext
/opsx:apply add-cfp-feature --filter="backend,shared"
```

### UI:

#### Spec:

```plaintext
/opsx:apply add-cfp-feature --filter="frontend"
```
