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
   - Nome do familiar e múltiplos lembretes personalizáveis com **escolha dos dias da semana** (`Dom` a `Sáb`) e **mínimo de 1 lembrete obrigatório**, com lista visível para editar, excluir ou baixar em `.ics` recorrente (`RRULE:FREQ=DAILY` ou `RRULE:FREQ=WEEKLY;BYDAY=...`).
   - Dica estratégica de 5 minutos por dia e repetição espaçada.
2. **Área de Missão sem Spoilers:**
   - Exibe apenas cartões liberados até o dia atual da missão e agendados para hoje.
   - Botões de áudio em inglês (`en-US`): **Ouvir Normal 🔊** e **Modo Tartaruga 🐢** com sistema híbrido leve:
     - **Online:** reproduz a voz neural de estúdio (`audio/*.mp3`) sob demanda pela internet, sem acumular MP3s no cache do celular.
     - **Offline ou frases novas:** muda automaticamente para a voz nativa do aparelho (`Web Speech API`), garantindo funcionamento mesmo sem internet.
   - Botão **Revelar Dica e Tradução 👀** com pronúncia escrita e tradução em português.
   - Tela comemorativa com confetes ao zerar o dia: *"Missão cumprida por hoje! Volte amanhã 🚀"*, incluindo:
     - **Painel de evolução (sem spoilers):** resumo das frases liberadas até hoje (Aprendendo, Quase lá e Dominadas), com toque rápido para ouvir a pronúncia e ver quando cada frase volta.
     - **Botão "🔓 Fazer +2 frases novas hoje":** permite ao usuário avançar além da meta diária se estiver animado, com orientação saudável de repetição espaçada caso exagere no mesmo dia, mantendo futuras frases sem spoilers até serem desbloqueadas.
     - **Tela dedicada de Configurações (`⚙️` no menu `☰`):** permite personalizar livremente de 1 a 10 frases novas por dia (com destaque e feedback educativo recomendando 2/dia), escolher o tema visual (**Automático**, **Claro** ou **Escuro**) e ativar/silenciar os efeitos sonoros.
     - **Botão "🔁 Repetir lições de hoje":** inicia um modo de treino extra com as frases liberadas até hoje sem alterar o agendamento SRS.
     - **Botão "⏰ Ver lembretes":** abre diretamente a área de lembretes salvos para visualizar, editar, adicionar ou exportar.
   - **Layout estilo app nativo unificado:** cabeçalho e rodapé fixos presentes desde a tela inicial (boas-vindas), na missão e na tela de Perfil e Lembretes, permitindo ver o avatar e o nome ganhando vida ao vivo no topo e eliminando espaços vazios no topo.
   - **Versão visível no rodapé (`APP_VERSION`):** exibe discretamente a versão atual no rodapé fixo para o usuário acompanhar cada atualização.
3. **Repetição Espaçada (SRS):**
   - **Deu branco 😅:** reseta para nível 0 e volta no final da fila de hoje.
   - **Deu uma travada 🤔:** mantém o nível atual (ou sobe para 1) e volta amanhã (`+1 dia`).
   - **Moleza! 😎:** intervalos crescentes de 2, 4, 7 e 15 dias (**Dominado ⭐**).
4. **Área do Mestre (`🔒`) protegida por PIN:**
   - PIN padrão inicial: `1234`, com aviso interno incentivando a troca caso desejem evitar spoilers das crianças.
   - Recuperação segura de PIN ("Esqueceu o PIN?") com confirmação para adultos (palavra `MESTRE` + multiplicação) que redefine para `1234` sem apagar progresso ou frases.
   - **Área do Mestre turbinada com Múltiplas Missões e 4 abas:**
     - **Seletor e criador de Missões:** crie novas missões (Missão 2, Missão 3...), edite nome/emoji/descrição e vincule frases a cada missão.
     - **Nova:** cadastro individual com botão `🔊 Ouvir teste`, chips de dias rápidos e contador de frases por dia.
     - **Em Lote (`⚡`):** cole várias frases no formato `Inglês | Pronúncia | Tradução | Dia` (com distribuição automática de 2 frases/dia dentro da missão selecionada).
     - **Frases:** lista filtrável por missão e por dia com `🔊 Ouvir`, `✏️ Editar`, `🗑️ Excluir` e controle do dia atual.
     - **Enviar:** compartilhamento completo no WhatsApp (`v2`, levando missões e frases preservando o progresso individual), cópia do link e backup em texto.
5. **Novidades Estilo Stories (1 por vez) e Tutorial Enxuto (`❓` + alerta `!`):**
   - Controlado por `TUTORIAL_VERSION` e `TUTORIAL_WHATS_NEW` em `app.js`.
   - Quando há novidades, o alerta `!` aparece no botão `❓`. Ao tocar, exibe **1 novidade por vez** (estilo Stories com barrinhas de progresso e leitura rápida) e link discreto **"Ver guia completo do app"** abaixo.
   - Dicas educativas usam revelação progressiva (acordeão expansível) e textos curtos escaneáveis.
6. **Minha Jornada (`🔥`), Tema Visual, Menu Sanduíche (`☰`), Placar (`🏆`) e Sugerir Melhoria (`💡`):**
   - **Minha Jornada (`🔥` clicável no cabeçalho):** exibe barra de XP e patente, calendário visual dos últimos 7 dias, sequência atual/recorde, **Missões expansíveis** (clique no nome da missão para ver as etapas por dia, praticar etapas liberadas ou tocar em **`🔓 Desbloquear`** direto em etapas futuras com orientação SRS) e o card de **Próximas Missões** com atalho protegido por PIN para o Mestre cadastrar novas missões.
   - **Modo Escuro nativo (`[data-theme="dark"]` + `color-scheme`):** evita inversões estranhas do navegador do celular e permite escolher **Automático**, **Claro** ou **Escuro** em Configurações.
   - **Cabeçalho enxuto e escalável:** exibe os ícones principais (`🔥`, `🏆`, `❓`) ao lado do menu sanduíche (`☰`), que concentra Perfil e Lembretes, Placar, Tutorial, Sugerir Melhoria, Efeitos Sonoros e Área do Mestre.
   - **Placar da Família e Amigos (`🏆`):** gera XP baseado em sequência, revisões e frases dominadas; permite compartilhar o progresso via link no WhatsApp (`?placar=...`) e importar automaticamente os amigos no ranking local, 100% sem servidor.
   - **Sugerir Melhoria (`💡`):** permite escolher uma categoria, escrever a dica/opinião e enviar formatada no WhatsApp ou copiar o texto.

---

## Regras Permanentes para Futuras Alterações
Sempre que qualquer mudança ou nova funcionalidade for feita neste projeto, seguir obrigatoriamente este checklist:

1. **Sempre atualizar as versões, manter o rodapé fixo e curar bem as novidades:**
   - **Nunca retirar ou esconder o rodapé fixo discreto** (`Projeto Level Up vX.X • 100% Local & Privado 🛡️`), mantendo `.app-shell` ancorado em `top: 0; bottom: 0` e `.app-scroll-body` com `flex: 1 1 0%; min-height: 0;` para que o rodapé fique sempre visível em qualquer celular.
   - Incrementar `APP_VERSION` em `app.js` (exibida discretamente no rodapé fixo).
   - Incrementar `TUTORIAL_VERSION` e atualizar `TUTORIAL_WHATS_NEW` em `app.js` apenas quando houver **1 a 2 novidades realmente úteis para o usuário final** (nunca listar correções internas de bug ou detalhes técnicos nas novidades!).
   - Incrementar `CACHE_NAME` em `sw.js` para garantir que celulares com o app instalado baixem automaticamente a nova versão.
2. **Manter o Tutorial Guiado sempre em dia:** revisar os passos de `TUTORIAL_STEPS` em `app.js` sempre que algum botão, tela ou comportamento mudar.
3. **Linguagem natural e humana (sem indícios de IA):** evitar travessões (`—` / `–`) e frases artificiais em todos os textos visíveis ao usuário (`index.html`, `app.js`, `manifest.webmanifest`).
4. **Mobile-first sem scroll horizontal:** testar todos os componentes pensando em telas de 320px a 430px, mantendo containers contidos (`minmax(0, 1fr)`, `flex-wrap`, barras horizontais internas quando necessário) e botões de ação bem alinhados e centralizados.
5. **Privacidade intacta:** nunca adicionar rastreadores, analytics externos ou armazenamento de dados da família fora do `localStorage`.

---

## Estrutura de Arquivos
- `index.html`: estrutura das telas, modais e tutorial guiado.
- `styles.css`: tema gamificado (roxo, verde-água e laranja), animações e layout responsivo.
- `app.js`: lógica completa de estado local, repetição espaçada, voz `en-US`, `.ics`, PIN, CRUD e compartilhamento via WhatsApp.
- `manifest.webmanifest`: metadados e ícones do PWA.
- `sw.js`: Service Worker leve (cache apenas dos arquivos essenciais do app e ícones; áudios reproduzidos sob demanda online).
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
