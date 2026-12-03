# Next + Payload Template

Template base: [Next.js](https://nextjs.org) (App Router, TypeScript, Tailwind) com [Payload CMS](https://payloadcms.com) integrado no mesmo app.

- **Banco de dados**: [Supabase](https://supabase.com) (Postgres) — todas as coleções/dados do Payload.
- **Armazenamento de mídia**: [Cloudflare R2](https://developers.cloudflare.com/r2/) (S3-compatible) — imagens, vídeos e arquivos pesados.

## Pré-requisitos

- Node.js 20 ou 22 (LTS). Evite Node 24 para rodar comandos do Payload CLI (`payload generate:*`) — há uma incompatibilidade conhecida entre o `tsx` usado pelo Payload e módulos ESM com top-level await no Node 24, que quebra `payload generate:importmap` e `payload generate:types`. O `next dev` funciona normalmente em qualquer versão.
- Conta no [Supabase](https://supabase.com)
- Conta na [Cloudflare](https://dash.cloudflare.com) com R2 habilitado

## 1. Clonar e instalar

```bash
git clone https://github.com/colinatech18/next-payload-template.git meu-projeto
cd meu-projeto
npm install
```

## 2. Criar o projeto no Supabase

1. Acesse [supabase.com/dashboard](https://supabase.com/dashboard) e crie um novo projeto (escolha a região mais próxima, ex.: `sa-east-1` para Brasil).
2. Aguarde o projeto finalizar o provisionamento.
3. Vá em **Project Settings → Database → Connection string**, aba **URI**.
4. Copie a string (algo como `postgresql://postgres:[PASSWORD]@db.[PROJECT_REF].supabase.co:5432/postgres`) e substitua `[PASSWORD]` pela senha do banco definida na criação do projeto.

> O Payload cria as tabelas automaticamente (push de schema) ao subir com `DATABASE_URI` válida — não é necessário rodar migrations manualmente em desenvolvimento.

## 3. Criar o bucket no Cloudflare R2

1. No [dashboard da Cloudflare](https://dash.cloudflare.com), vá em **R2 Object Storage** e crie um bucket (ex.: `meu-projeto-media`).
2. Anote o **Account ID** (visível na barra lateral do dashboard, ou em R2 → Overview).
3. Vá em **R2 → Manage R2 API Tokens** e crie um token com permissão de **leitura e escrita** (Object Read & Write) restrito ao bucket criado.
4. Guarde o **Access Key ID** e o **Secret Access Key** gerados (o secret só é exibido uma vez).
5. O endpoint S3-compatible do R2 segue o formato:
   ```
   https://<ACCOUNT_ID>.r2.cloudflarestorage.com
   ```

> Opcional: para servir os arquivos publicamente, configure um domínio público/custom domain para o bucket em **R2 → seu bucket → Settings → Public Access**.

## 4. Configurar variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Preencha o `.env`:

```bash
# Payload — gere um valor aleatório único por projeto/ambiente
# (ex.: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
PAYLOAD_SECRET=

# Supabase — connection string do passo 2
DATABASE_URI=postgresql://postgres:[PASSWORD]@db.[PROJECT_REF].supabase.co:5432/postgres

# Cloudflare R2 — credenciais e bucket do passo 3
R2_BUCKET=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_ENDPOINT=https://[ACCOUNT_ID].r2.cloudflarestorage.com
```

**Nunca** commite o `.env` — ele já está no `.gitignore`. Cada projeto/ambiente (dev, staging, produção) deve ter seu próprio `PAYLOAD_SECRET`, banco Supabase e bucket R2 (ou ao menos prefixos/buckets separados).

## 5. Rodar localmente

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Admin do Payload: [http://localhost:3000/admin](http://localhost:3000/admin) — na primeira execução, você será guiado para criar o primeiro usuário admin.

## Estrutura

- `src/app/(frontend)` — rotas públicas do Next.js (site).
- `src/app/(payload)` — rotas do Payload (`/admin` e `/api`), geradas pela integração `@payloadcms/next`.
- `src/collections` — definições das coleções do Payload (`Users`, `Media`, e as que você adicionar).
- `src/payload.config.ts` — configuração central do Payload (adapter Postgres/Supabase, plugin S3/R2, coleções, editor).

## Troubleshooting

- **`/admin` retorna 500 com `ECONNREFUSED`**: `DATABASE_URI` ausente ou incorreta — confira o passo 2.
- **Upload de mídia falha ou aparece aviso de `importMap` no console do servidor**: rode `npx payload generate:importmap` (requer Node 20/22, veja Pré-requisitos) para regenerar `src/app/(payload)/admin/importMap.js` com os componentes client-side do plugin S3.
- **Tela do `/admin` fica em branco/preta sem erro aparente**: geralmente é estado stale do dev server após trocar `.env` ou `next.config.ts` várias vezes. Pare o processo, apague a pasta `.next` e rode `npm run dev` novamente.

## Deploy

Qualquer plataforma compatível com Next.js (ex.: [Vercel](https://vercel.com)) funciona. Configure as mesmas variáveis de ambiente (`PAYLOAD_SECRET`, `DATABASE_URI`, `R2_*`) no ambiente de produção/staging, com um `PAYLOAD_SECRET` e banco/bucket dedicados (não reaproveite os de desenvolvimento).
