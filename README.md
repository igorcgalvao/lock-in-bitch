# Lock in bitch. We're getting hot!

App de treino (PWA instalável) para a sua rotina **Full Body de 5 dias** (Hipertrofia · Intermediário), com o visual do seu iPhone: papel de parede rosa, cartões brancos translúcidos, accent rosa e a sua ilustração em preto e branco.

Feito em HTML, CSS e JavaScript puros — **sem dependências e sem build**.

---

## O que tem no app

- **Treinos A–E** exatamente como no PDF: 29 exercícios, 3 a 4 séries cada, 8–12 reps, 60s de descanso. O app sugere o próximo treino da rotação (A → B → C → D → E) com base no último registro; dá para trocar manualmente pelo botão **Trocar**.
- **Tempo total da sessão**: começa ao iniciar o tempo ou ao concluir a primeira série/cardio; pausa, continua, reinicia com confirmação e fica salvo no aparelho.
- **Repetições por série (3 a 12)**: cada série tem seu seletor; a faixa 8–12 do treino fica destacada. Ao concluir uma série sem reps escolhidas, o seletor abre e a série é concluída na escolha. As repetições feitas em cada série ficam salvas no registro do dia (inclusive ao vivo) e aparecem no detalhe do calendário e no resumo.
- **Descanso por série**: stopwatch de 60s próprio de cada série (conta para cima, com barra de progresso e estado “Pronto”), que **para exatamente na meta** (não continua contando depois dos 60s), com **alarme no fim do intervalo**: um bipe estilo despertador digital (4 bipes por segundo em 2048 Hz com harmônicos fortes em 4 e 6 kHz, sintetizado via Web Audio API), que **repete a cada 1s e pulsa a tela** (faixa fixa + cartão da série/cardio) até você **tocar em qualquer lugar para parar**. No iPhone, a sessão de áudio vira `playback` só enquanto o alarme toca (fica audível mesmo com a chave Silencioso ligada; o iOS pode pausar ou abaixar a música nesse intervalo) e volta para `ambient` ao parar. Se você pausar o descanso antes da meta, o play retoma de onde parou; depois de pronto, use o zerar para recomeçar.
- **Carga em kg por exercício**: cada exercício aberto tem o campo **Carga de hoje** (aceita vírgula ou ponto, ex.: `42,5`), com dica da última carga registrada. A carga fica salva na sessão e no registro do dia no calendário.
- **Cardio depois da musculação**: stopwatch com alvos de **15, 20, 30 ou 40 min**, anel de progresso, conclusão automática ao bater a meta (dispara o mesmo alarme repetitivo até tocar na tela) ou botão **Concluir** antes. Depois de iniciado, os presets ficam bloqueados (use o zerar para trocar).
- **Concluir treino**: congela os cronômetros, salva o dia no calendário e mostra a comemoração. “Treinar novamente” permite começar outro treino (com confirmação).
- **Calendário**: resumo no topo com **treinos feitos até agora, faltas, melhorias semanais de peso, de repetições e de tempo e quantos treinos faltam no mês**; semana com marcação do treino feito (letra A–E), detalhe do dia (duração, séries, cardio, cargas e repetições registradas por série, status Concluído / Em andamento / Parcial), lista dos treinos da semana e navegação entre semanas (semanas futuras bloqueadas). O **mês fica oculto por padrão** e só é revelado pelo botão **Mês** (ícone de calendário no canto superior direito), com estatísticas do mês, navegação entre meses e seleção de dias.
- **Ajustes**: instruções de instalação, switch **Alarme no fim do descanso** (com botão **Testar som**), explicação do comportamento (música, segundo plano), switch **Tela acesa no treino**, rotina completa, **Exportar/Importar backup** em JSON e **Apagar todos os dados**.
- **Alarme audível no modo silencioso**: o app não chama pausa nem controla a mídia. O alarme é sintetizado no próprio navegador; no iPhone, a sessão de áudio fica em `ambient` durante o treino (mistura com a música) e muda para `playback` somente enquanto o alarme toca, para soar mesmo com a chave Silencioso ligada. O iOS pode pausar ou abaixar a música nesse intervalo e o modo de mistura é restaurado ao parar.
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

- **Treino**: toque no botão rosa de play para começar o tempo da sessão. Em cada exercício, escolha as repetições (3–12) e toque no círculo para concluir a série — o descanso de 60s daquela série começa automaticamente, para na meta e um alarme alto avisa quando ele termina. Ao terminar o exercício, o próximo abre sozinho.
- **Carga (kg) e repetições**: abra o exercício e preencha **Carga de hoje** (ex.: `40` ou `42,5`). A carga aparece no cabeçalho do exercício, no detalhe do dia no calendário e alimenta as melhorias semanais de peso do resumo. As repetições de cada série concluída aparecem no detalhe do dia e as melhorias de repetições (maior nº de reps numa série acima da melhor marca anterior do exercício) aparecem no resumo semanal.
- **Cardio**: escolha 15, 20, 30 ou 40 min e toque em **Iniciar cardio**. O tempo conta para cima e conclui sozinho ao bater a meta (ou toque em **Concluir** antes).
- **Fim do treino**: toque em **Concluir treino**. O treino vai para o calendário de hoje. Se quiser mudar de treino, use **Treinar novamente** ou **Trocar** (isso reinicia o registro de hoje após confirmação).
- **Calendário**: no topo fica o **resumo** (treinos feitos, faltas, faltam no mês, progresso da semana e melhorias de peso/tempo por semana). A semana mostra as letras dos treinos feitos. Toque em um dia para ver os detalhes (incluindo as cargas registradas). O calendário do mês fica escondido: toque no botão **Mês** para abrir; toque em um dia do mês para pular direto para a semana dele.
- **Treinos retroativos**: em qualquer dia **anterior a hoje** sem registro, o detalhe do dia mostra **Adicionar treino**; em dias com registro, **Editar registro**. O editor deixa escolher o treino (A–E), duração em minutos, cardio em minutos, as cargas em kg e as repetições por série de cada exercício (ex.: `8, 8, 10`). O registro entra no calendário, no detalhe do dia (marcado como **Manual**) e em todas as contas do resumo. Registros manuais podem ser removidos pelo editor; hoje continua sendo preenchido ao vivo pela sessão.
- **Critérios do resumo**: meta de **5 treinos por semana** (domingo a sábado); **faltas** = treinos abaixo de 5 em semanas já encerradas desde o seu primeiro treino registrado; **faltam no mês** = meta proporcional de 5 a cada 7 dias no mês (ex.: 22 em um mês de 31 dias) menos os treinos do mês; **peso** = a maior carga da semana superou a melhor marca anterior do exercício; **repetições** = a maior quantidade de reps numa série na semana superou a melhor marca anterior do exercício; **tempo** = média das sessões concluídas na semana ficou menor que a da semana anterior.
- **Ajustes**: instruções de instalação, switch do alarme (com **Testar som**), switch de tela acesa, rotina completa, **Exportar backup** (baixa um JSON com histórico, cargas, repetições, sessão de hoje e ajustes), **Importar backup** (substitui os dados do app após confirmação; valida o arquivo) e apagar dados.
- **Trocar o supino inclinado**: no Treino A, o Banco Supino Inclinado pode ser substituído pelo Supino Inclinado com Halteres — a troca fica salva na sessão.

---

## Personalizar

- **Cores e fontes**: variáveis no topo de `styles.css` (`:root`), por exemplo `--rose`, `--rose-strong`, `--paper`, `--ink`.
- **Rotina**: lista `WORKOUTS` no início de `app.js` (nomes, séries, reps, descanso e imagens).
- **Presets de cardio**: `CARDIO_PRESETS` e `CARDIO_DEFAULT` em `app.js`.
- **Textos dos ajustes/sobre**: funções `settingsTabHTML`, `aboutSheetHTML` e `routineSheetHTML` em `app.js`.

Ao publicar uma alteração, quem já usa o app recebe a versão nova ao abrir com internet (o service worker busca primeiro na rede, então atualiza o cache sozinho). Se quiser forçar a limpeza de caches antigos, aumente o nome em `const CACHE = 'lockin-shell-v8'` no `sw.js`.

---

## Sobre o “widget” na Tela de Início

O que foi entregue é um **PWA instalável**: o app fica na Tela de Início com o seu ícone, abre em tela cheia e funciona offline. Dentro do app, o cartão de sessão tem aparência de widget (tempo total, treino do dia, progresso e play/pause) e vira uma barra flutuante ao rolar a página.

**Limitação real:** um widget nativo do iOS (aqueles blocos na Tela de Início/Tela de Bloqueio que atualizam sozinhos) só pode ser criado com **WidgetKit**, no Xcode, dentro de um app nativo Swift/SwiftUI com um target de extensão de widget — isso não é possível a partir de um site/PWA. Para ter esse widget nativo, seria preciso um app iOS separado (com conta de desenvolvedor Apple para distribuir/instalar por TestFlight ou Xcode). A parte web já está pronta e pode ser reaproveitada como a tela do app nativo no futuro.

---

## Limitações e observações honestas

- **Dados locais**: o histórico fica no armazenamento do Safari daquele iPhone. Limpar os dados do site no Safari, trocar de aparelho ou usar outro navegador faz o histórico não aparecer lá (não há sincronização em nuvem).
- **Widget nativo do iOS**: não é possível a partir de PWA (veja acima).
- **Alarme e notificações**: o aviso é um bipe estilo despertador digital (4 bipes curtos por segundo em 2048 Hz com harmônicos em 4 e 6 kHz, repetido a cada 1s), gerado no próprio app (sem notificação do sistema), que só para quando você toca na tela ou tecla algo; enquanto toca, o cartão da série/cardio, a faixa de alerta e o toast pulsam. O descanso para na meta e não conta tempo excedente. No iPhone, o app trata o AudioContext no estado `interrupted` (troca de app, música, tela bloqueada, ligação) chamando `resume()` em qualquer estado não-running, reaquece o áudio em todo gesto (pointerdown/touchstart/touchend/click/keydown) e cicla a categoria da sessão (`ambient` → `playback`) para reaplicá-la após interrupções; com o alarme ativo a sessão fica em `playback`, por isso o bipe é audível mesmo com a chave Silencioso ligada (o iOS pode pausar/abaixar a música enquanto o alarme toca). O alarme só é pontual com o app aberto em primeiro plano: se a tela estiver bloqueada ou o iOS suspender o app, ele toca ao voltar (o estado “Pronto” já aparece e o tempo fica parado na meta). O alarme pode ser desligado em Ajustes. No iOS, o áudio só é liberado depois de uma interação com a tela; se ainda assim não sair som, confira o volume de mídia do iPhone e toque em **Testar som** em Ajustes.
- **Backup**: o JSON exportado contém histórico, cargas, repetições, sessão de hoje e ajustes. Guarde-o em local seguro; ao importar, os dados atuais do app naquele aparelho são substituídos após confirmação. Não há sincronização automática entre aparelhos.
- **Seus dados antigos são preservados**: os campos novos (carga, repetições por série, resumo, ajuste de som, registros manuais) são opcionais e preenchidos automaticamente com padrões ao abrir a versão nova; a chave `lockin.workout.v1` e os registros já salvos não são apagados nem migrados de forma destrutiva.
- **Concluir treino sem nada feito**: o app só registra o dia quando há pelo menos uma série concluída ou cardio feito.
- **Um treino por dia**: o calendário guarda um registro por dia; “Treinar novamente”/“Trocar” substitui o registro daquele dia após confirmação. Um registro manual de dia passado substitui o registro existente daquele dia (com aviso no editor).

---

## Créditos

- Rotina: PDF de treino Full Body de 5 dias (Igor Galvão).
- Ilustração e ícone: arte em preto e branco enviada por você.
- Paleta: rosa do seu papel de parede.
