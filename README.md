# Projeto Level Up: Inglês em Família 🚀

Web App responsivo (mobile-first, estilo PWA) feito para uma família aprender inglês junta com missões diárias curtas, divertidas e 100% privadas.

**Link publicado (GitHub Pages com HTTPS):**
https://cristiandelucaitj-lang.github.io/projeto-level-up/

---

## Princípios e Privacidade
- **100% local (`localStorage`):** nenhum banco de dados externo, servidor de terceiros, login ou cadastro com e-mail.
- **Conta apenas do organizador:** somente quem publica precisa de conta gratuita no GitHub. Os familiares apenas abrem o link no celular e começam a usar.
- **PWA offline:** funciona com atalho/aplicativo na tela inicial e continua operando offline após o primeiro acesso.

---

## Funcionalidades Principais
1. **Boas-vindas e Perfil:**
   - Escolha de avatar em uma única fileira horizontal deslizável (estilo WhatsApp).
   - Nome do familiar e múltiplos lembretes diários personalizáveis (ex: ao acordar, intervalo da escola/trabalho, à noite), com lista visível para editar, excluir ou baixar individualmente ou todos juntos em `.ics` recorrente (`RRULE:FREQ=DAILY`).
   - Dica estratégica de 5 minutos por dia e repetição espaçada.
2. **Área de Missão sem Spoilers:**
   - Exibe apenas cartões liberados até o dia atual da missão e agendados para hoje.
   - Botões de áudio em inglês (`en-US`): **Ouvir Normal 🔊** e **Modo Tartaruga 🐢** com sistema híbrido:
     - **Voz neural de estúdio (`audio/*.mp3`)** em velocidade normal e lenta nativa, salva no cache offline do celular pelo Service Worker.
     - **Fallback automático (Web Speech API)** para frases novas cadastradas manualmente pelo Mestre, priorizando vozes naturais online e caindo para a voz local do celular quando offline.
   - Botão **Revelar Dica e Tradução 👀** com pronúncia escrita e tradução em português.
   - Tela comemorativa com confetes ao zerar o dia: *"Missão cumprida por hoje! Volte amanhã 🚀"*.
3. **Repetição Espaçada (SRS):**
   - **Deu branco 😅:** reseta para nível 0 e volta no final da fila de hoje.
   - **Deu uma travada 🤔:** mantém o nível atual (ou sobe para 1) e volta amanhã (`+1 dia`).
   - **Moleza! 😎:** intervalos crescentes de 2, 4, 7 e 15 dias (**Dominado ⭐**).
4. **Área do Mestre (`🔒`) protegida por PIN:**
   - PIN padrão inicial: `1234`, com aviso interno incentivando a troca caso desejem evitar spoilers das crianças.
   - Recuperação segura de PIN ("Esqueceu o PIN?") com confirmação para adultos (palavra `MESTRE` + multiplicação) que redefine para `1234` sem apagar progresso ou frases.
   - CRUD completo de frases (Inglês, Pronúncia Escrita, Tradução e Dia da Missão), controle do dia atual e botão **Compartilhar Missão no WhatsApp 💬** com importação automática via URL preservando o progresso individual de cada familiar.
5. **Tutorial Guiado com Alerta de Novidades (`!`):**
   - Acessível no botão `❓` do topo e aberto automaticamente no primeiro uso.
   - Controlado por `TUTORIAL_VERSION` e `TUTORIAL_WHATS_NEW` em `app.js`, exibindo o alerta `!` sempre que há novidades.

---

## Regras Permanentes para Futuras Alterações
Sempre que qualquer mudança ou nova funcionalidade for feita neste projeto, seguir obrigatoriamente este checklist:

1. **Atualizar o Tutorial Guiado:** revisar os passos de `TUTORIAL_STEPS`, atualizar `TUTORIAL_WHATS_NEW` e incrementar `TUTORIAL_VERSION` em `app.js` para acender o alerta `!` no botão `❓`.
2. **Linguagem natural e humana (sem indícios de IA):** evitar travessões (`—` / `–`) e frases artificiais em todos os textos visíveis ao usuário (`index.html`, `app.js`, `manifest.webmanifest`).
3. **Mobile-first sem scroll horizontal:** testar todos os componentes pensando em telas de 320px a 430px, mantendo containers contidos (`minmax(0, 1fr)`, `flex-wrap`, barras horizontais internas quando necessário).
4. **Atualização automática do PWA:** incrementar `CACHE_NAME` em `sw.js` sempre que arquivos estáticos forem modificados, garantindo que celulares com o app instalado recebam a versão nova ao abrir com internet.
5. **Privacidade intacta:** nunca adicionar rastreadores, analytics externos ou armazenamento de dados da família fora do `localStorage`.

---

## Estrutura de Arquivos
- `index.html`: estrutura das telas, modais e tutorial guiado.
- `styles.css`: tema gamificado (roxo, verde-água e laranja), animações e layout responsivo.
- `app.js`: lógica completa de estado local, repetição espaçada, voz `en-US`, `.ics`, PIN, CRUD e compartilhamento via WhatsApp.
- `manifest.webmanifest`: metadados e ícones do PWA.
- `sw.js`: Service Worker (network-first para código do app e cache-first para áudios neurais e ícones).
- `audio/`: áudios MP3 em inglês americano com voz neural (`en-US-AvaMultilingualNeural`, normal e modo tartaruga).
- `icons/`: ícones do aplicativo (`icon.svg`, `icon-192.png`, `icon-512.png`).

---

## Como Publicar Atualizações (Git)
Na raiz do projeto:
```bash
git add .
git commit -m "Descrição clara da melhoria"
git push
```
O GitHub Pages publica automaticamente em cerca de 1 minuto.
