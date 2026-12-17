# Lock in bitch. We're getting hot!

App de treino (PWA instalável) para a sua rotina **Full Body de 5 dias** (Hipertrofia · Intermediário), com o visual do seu iPhone: papel de parede rosa, cartões brancos translúcidos, accent rosa e a sua ilustração em preto e branco.

Feito em HTML, CSS e JavaScript puros — **sem dependências, sem build e sem áudio**.

---

## O que tem no app

- **Treinos A–E** exatamente como no PDF: 29 exercícios, 3 a 4 séries cada, 8–12 reps, 60s de descanso. O app sugere o próximo treino da rotação (A → B → C → D → E) com base no último registro; dá para trocar manualmente pelo botão **Trocar**.
- **Tempo total da sessão**: começa ao iniciar o tempo ou ao concluir a primeira série/cardio; pausa, continua, reinicia com confirmação e fica salvo no aparelho.
- **Repetições por série (3 a 12)**: cada série tem seu seletor; a faixa 8–12 do treino fica destacada. Ao concluir uma série sem reps escolhidas, o seletor abre e a série é concluída na escolha.
- **Descanso por série**: stopwatch de 60s próprio de cada série (conta para cima, com barra de progresso e estado “Pronto”). Só um descanso corre ao mesmo tempo; ao concluir uma série o descanso dela começa sozinho e os anteriores pausam. Dá para iniciar, pausar, continuar e zerar o descanso de cada série.
- **Cardio depois da musculação**: stopwatch com alvos de **15, 20, 30 ou 40 min**, anel de progresso, conclusão automática ao bater a meta ou botão **Concluir** antes. Depois de iniciado, os presets ficam bloqueados (use o zerar para trocar).
- **Concluir treino**: congela os cronômetros, salva o dia no calendário e mostra a comemoração. “Treinar novamente” permite começar outro treino (com confirmação).
- **Calendário**: semana com marcação do treino feito (letra A–E), detalhe do dia (duração, séries, cardio, status Concluído / Em andamento / Parcial), lista dos treinos da semana e navegação entre semanas (semanas futuras bloqueadas). O **mês fica oculto por padrão** e só é revelado pelo botão **Mês** (ícone de calendário no canto superior direito), com estatísticas do mês, navegação entre meses e seleção de dias.
- **Ajustes**: instruções de instalação, explicação do comportamento (música, segundo plano, sem alarme sonoro), switch **Tela acesa no treino**, rotina completa e **Apagar todos os dados**.
- **Sua música nunca para**: o app não usa nenhuma API de áudio, não toca sons, não vibra e não pede notificação. O “descanso pronto” e o “cardio concluído” aparecem só na tela (estado + aviso discreto).
- **Cronômetros em segundo plano**: todos os tempos são calculados por timestamps (`Date.now()`). Se o iOS pausar o app ou a tela apagar, ao voltar os tempos ficam certos na hora.
- **Tela sempre acesa (opcional)**: usa Wake Lock quando o navegador permite (o iPhone/iPad libera no Safari 16.4+). Pode ser desligado nos Ajustes.
- **Offline**: depois da primeira abertura com internet, o app funciona sem conexão (service worker com rede primeiro e cache como reserva).
- **Seus dados ficam só neste aparelho** (armazenamento local do navegador). Não há login, servidor ou sincronização entre aparelhos.

---

## Estrutura

```
lock-in-bitch/
├── index.html              # Estrutura e ícones SVG
├── styles.css              # Visual (fundo rosa, cartões, sheets, responsivo)
├── app.js                  # Rotina, estado, cronômetros, render, calendário
├── sw.js                   # Service worker (offline)
├── manifest.webmanifest    # Manifesto do PWA
├── apple-touch-icon.png    # Ícone usado ao adicionar à Tela de Início (iOS)
├── favicon.png
├── assets/
│   ├── art.webp / art.png  # Sua ilustração (preto e branco, fundo transparente)
│   ├── icons/              # Ícones 192, 512, maskable, 1024 e favicon
│   └── exercises/          # 25 miniaturas dos exercícios (extraídas do PDF)
└── README.md
```

---

## Como abrir no computador

O app é estático. Na pasta `lock-in-bitch`:

```bash
python3 -m http.server 8080
```

Depois abra `http://localhost:8080` no navegador. (Qualquer servidor estático funciona; o service worker exige `localhost` ou HTTPS.)

---

## Como colocar no iPhone (Tela de Início)

### Jeito recomendado: hospedar em HTTPS (grátis)

Para funcionar **offline** e abrir em tela cheia como app, o iPhone precisa acessar por HTTPS. Qualquer hospedagem estática gratuita serve — por exemplo **Netlify Drop** (arrastar a pasta), **Cloudflare Pages**, **GitHub Pages** ou **Vercel**. Envie o conteúdo da pasta `lock-in-bitch` (o `index.html` precisa ficar na raiz do endereço publicado).

1. Publique a pasta e abra o endereço no **Safari** do iPhone.
2. Toque em **Compartilhar** → **Adicionar à Tela de Início** → **Adicionar**.
3. O ícone do app aparece na sua Tela de Início com o seu desenho em preto e branco. Abrindo por ele, o app roda em tela cheia, sem a barra do Safari.

> Dica: o endereço publicado é público para quem tiver o link, mas o histórico de treinos fica salvo apenas no seu iPhone.

### Só para testar na rede de casa (sem hospedar)

Na pasta do projeto:

```bash
python3 -m http.server 8080 --bind 0.0.0.0
```

No iPhone, na mesma rede Wi‑Fi, abra `http://IP-DO-COMPUTADOR:8080`. Dá para usar e adicionar à Tela de Início, mas o iPhone não habilita o modo offline do service worker em `http` (só em HTTPS ou `localhost`) — por isso, para o dia a dia, prefira a hospedagem em HTTPS.

---

## Como usar no dia a dia

- **Treino**: toque no botão rosa de play para começar o tempo da sessão. Em cada exercício, escolha as repetições (3–12) e toque no círculo para concluir a série — o descanso de 60s daquela série começa automaticamente. Ao terminar o exercício, o próximo abre sozinho.
- **Cardio**: escolha 15, 20, 30 ou 40 min e toque em **Iniciar cardio**. O tempo conta para cima e conclui sozinho ao bater a meta (ou toque em **Concluir** antes).
- **Fim do treino**: toque em **Concluir treino**. O treino vai para o calendário de hoje. Se quiser mudar de treino, use **Treinar novamente** ou **Trocar** (isso reinicia o registro de hoje após confirmação).
- **Calendário**: a semana mostra as letras dos treinos feitos. Toque em um dia para ver os detalhes. O calendário do mês fica escondido: toque no botão **Mês** para abrir; toque em um dia do mês para pular direto para a semana dele.
- **Ajustes**: instruções de instalação, switch de tela acesa, rotina completa e apagar dados.
- **Trocar o supino inclinado**: no Treino A, o Banco Supino Inclinado pode ser substituído pelo Supino Inclinado com Halteres — a troca fica salva na sessão.

---

## Personalizar

- **Cores e fontes**: variáveis no topo de `styles.css` (`:root`), por exemplo `--rose`, `--rose-strong`, `--paper`, `--ink`.
- **Rotina**: lista `WORKOUTS` no início de `app.js` (nomes, séries, reps, descanso e imagens).
- **Presets de cardio**: `CARDIO_PRESETS` e `CARDIO_DEFAULT` em `app.js`.
- **Textos dos ajustes/sobre**: funções `settingsTabHTML`, `aboutSheetHTML` e `routineSheetHTML` em `app.js`.

Ao publicar uma alteração, quem já usa o app recebe a versão nova ao abrir com internet (o service worker busca primeiro na rede, então atualiza o cache sozinho). Se quiser forçar a limpeza de caches antigos, aumente o nome em `const CACHE = 'lockin-shell-v3'` no `sw.js`.

---

## Sobre o “widget” na Tela de Início

O que foi entregue é um **PWA instalável**: o app fica na Tela de Início com o seu ícone, abre em tela cheia e funciona offline. Dentro do app, o cartão de sessão tem aparência de widget (tempo total, treino do dia, progresso e play/pause) e vira uma barra flutuante ao rolar a página.

**Limitação real:** um widget nativo do iOS (aqueles blocos na Tela de Início/Tela de Bloqueio que atualizam sozinhos) só pode ser criado com **WidgetKit**, no Xcode, dentro de um app nativo Swift/SwiftUI com um target de extensão de widget — isso não é possível a partir de um site/PWA. Para ter esse widget nativo, seria preciso um app iOS separado (com conta de desenvolvedor Apple para distribuir/instalar por TestFlight ou Xcode). A parte web já está pronta e pode ser reaproveitada como a tela do app nativo no futuro.

---

## Limitações e observações honestas

- **Dados locais**: o histórico fica no armazenamento do Safari daquele iPhone. Limpar os dados do site no Safari, trocar de aparelho ou usar outro navegador faz o histórico não aparecer lá (não há sincronização em nuvem).
- **Widget nativo do iOS**: não é possível a partir de PWA (veja acima).
- **Sem som nem notificação**: por escolha, nada toca. Se a tela estiver bloqueada quando o descanso terminar, você vê o estado “Pronto” ao olhar para o app — o tempo continua correndo por timestamp e estará correto.
- **Concluir treino sem nada feito**: o app só registra o dia quando há pelo menos uma série concluída ou cardio feito.
- **Um treino por dia**: o calendário guarda um registro por dia; “Treinar novamente”/“Trocar” substitui o registro daquele dia após confirmação.

---

## Créditos

- Rotina: PDF de treino Full Body de 5 dias (Igor Galvão).
- Ilustração e ícone: arte em preto e branco enviada por você.
- Paleta: rosa do seu papel de parede.
