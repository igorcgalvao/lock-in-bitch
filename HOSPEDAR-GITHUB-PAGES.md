# Como hospedar o app no GitHub Pages

O app é 100% estático (HTML, CSS, JS e imagens) e usa **caminhos relativos** — por isso funciona direto no GitHub Pages, inclusive no endereço com subpasta (`https://SEU-USUARIO.github.io/lock-in-bitch/`), com HTTPS e service worker (offline no iPhone).

> O GitHub Pages é grátis para repositórios **públicos**. O código do app fica visível para quem tiver o link, mas seus dados de treino continuam salvos **só no seu iPhone** (armazenamento local do navegador).

---

## Opção 1 — Pelo site do GitHub (sem usar terminal)

### 1. Crie o repositório
1. Entre em [github.com](https://github.com) e faça login (ou crie uma conta).
2. Clique em **+** (canto superior direito) → **New repository**.
3. Em **Repository name**, escreva `lock-in-bitch` (ou outro nome, sem espaços).
4. Marque **Public**.
5. Não marque "Add a README file" (você já tem um).
6. Clique em **Create repository**.

### 2. Envie os arquivos
Na página do repositório recém-criado:

1. Clique em **uploading an existing file** (link azul no meio da página).
2. Abra a pasta `lock-in-bitch` no seu computador e **selecione todo o conteúdo**:
   - `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`
   - `apple-touch-icon.png`, `favicon.png`
   - a pasta `assets/` inteira
   - `README.md` e este arquivo (opcionais)
3. **Arraste tudo para a área de upload do GitHub** (as pastas `assets/` e `assets/exercises/` são preservadas).
   - ⚠️ Importante: envie o **conteúdo** da pasta, não a pasta `lock-in-bitch` como uma pasta dentro do repositório. O `index.html` precisa ficar na **raiz** do repositório.
   - O `.gitignore` e outros arquivos ocultos não existem no projeto; não precisa se preocupar.
4. Em **Commit changes**, escreva por exemplo `App de treino` e clique em **Commit changes**.

### 3. Ative o GitHub Pages
1. No repositório, clique em **Settings** (aba no topo).
2. No menu lateral, clique em **Pages**.
3. Em **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` e pasta `/ (root)`
4. Clique em **Save**.
5. Aguarde 1–3 minutos. O endereço aparece no topo da própria página de Pages:
   **`https://SEU-USUARIO.github.io/lock-in-bitch/`**

### 4. Abra no iPhone e instale
1. No iPhone, abra o endereço no **Safari**.
2. Toque em **Compartilhar** (quadrado com seta para cima) → **Adicionar à Tela de Início** → **Adicionar**.
3. O app abre em tela cheia pelo ícone, com o seu personagem.
4. Abra uma vez com internet para o service worker guardar tudo; depois disso funciona **offline**.
5. Nos **Ajustes** do app também há esse passo a passo.

### 5. Atualizar o app depois
1. No repositório, abra o arquivo que mudou → ícone de lápis (**Edit**) → altere → **Commit changes**.
   - Para trocar uma imagem, use **Add file → Upload files** e envie o arquivo novo com o mesmo nome (substitui).
2. Aguarde ~1 minuto e abra o app com internet: o service worker é **network-first** (busca a versão nova na rede e atualiza o cache sozinho). Se demorar a aparecer, feche e abra o app de novo.
3. Se você mudar o `sw.js` ou quiser forçar renovação total do cache, aumente o número em `const CACHE = 'lockin-shell-v3';` (ex.: `v4`).

---

## Opção 2 — Pelo terminal (git)

Pré-requisito: [git](https://git-scm.com) instalado e uma conta no GitHub.

```bash
cd "/home/igorgalvao/Documentos/Projeto Padrão/lock-in-bitch"

git init
git add .
git commit -m "Lock in bitch — PWA de treino"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/lock-in-bitch.git
git push -u origin main
```

- Crie o repositório **vazio** no GitHub antes (sem README) ou use `gh repo create` se tiver o GitHub CLI.
- No primeiro `push`, o GitHub pede login: use o **GitHub Desktop**, um **Personal Access Token** (Senha → Tokens) ou o gerenciador de credenciais do seu sistema.
- Depois de enviar, faça o passo **3 (Ative o GitHub Pages)** acima no site.

Para atualizações futuras:

```bash
git add -A
git commit -m "Ajustes no app"
git push
```

---

## Se algo der errado

| Sintoma | Causa provável | Solução |
|---|---|---|
| **404** em `SEU-USUARIO.github.io/lock-in-bitch/` | `index.html` ficou dentro de uma subpasta | O `index.html` precisa estar na raiz do repositório. Reenvie/mova os arquivos. |
| 404 logo após ativar o Pages | O Pages ainda está publicando | Espere 1–3 min e recarregue. Veja **Actions** no repositório. |
| Layout sem CSS ou tela branca | Falta a pasta `assets/` ou `styles.css`/`app.js` | Confirme que os arquivos estão na raiz e a pasta `assets/` foi enviada inteira. |
| Mudança não aparece no iPhone | Cache do service worker / Safari | Abra com internet, feche e reabra o app; ou aumente a versão do `CACHE` no `sw.js`. |
| Não instala como app / não abre em tela cheia | Aberto no navegador errado | Use o **Safari** do iPhone → Compartilhar → Adicionar à Tela de Início. |
| Não funciona offline | Service worker ainda não instalou | Abra o app uma vez com internet e aguarde alguns segundos; depois teste no modo avião. |
| Erro de permissão no push | Autenticação do git | Configure um Personal Access Token ou use o GitHub Desktop. |

---

## Perguntas rápidas

**Preciso de domínio próprio?** Não. O endereço `SEU-USUARIO.github.io/lock-in-bitch/` já tem HTTPS. Se quiser um domínio seu, em **Settings → Pages → Custom domain** (e ative *Enforce HTTPS*).

**O link fica público?** Sim, qualquer pessoa com o endereço consegue abrir o app. Se quiser deixá-lo privado, use GitHub Pro/Team (Pages privado) ou outra hospedagem com controle de acesso.

**Tem custo?** GitHub Pages é gratuito para repositórios públicos (limite de ~1 GB no site e ~100 GB/mês de tráfego — o app tem poucos MB).

**Tempo do GitHub Pages x mudanças:** o deploy costuma levar de 30 segundos a 2 minutos após o commit.
