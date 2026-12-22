# Clube Tênis Premium — pacote PWA para testes

Aplicação reconstruída em Next.js 15 + React 19 + Supabase, com identidade visual verde, marfim e dourado e configuração de Progressive Web App (PWA).

## Requisitos
- Node.js 20 ou 22
- npm
- Projeto Supabase Premium de testes
- Para instalar como aplicativo em dispositivos: publicar em endereço HTTPS (Vercel ou outro host HTTPS)

## Rodar localmente
1. Descompacte o projeto.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local`.
4. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` com os valores públicos do projeto Supabase Premium.
5. Execute `npm run dev` e abra `http://localhost:3000`.
6. Execute `npm run typecheck` e `npm run build` para validar o código.

## Instalar no Android
1. Publique a aplicação em HTTPS.
2. Abra o endereço no Chrome ou navegador compatível.
3. Use o aviso **Instalar** quando aparecer ou o menu do navegador → **Instalar aplicativo / Adicionar à tela inicial**.

## Instalar no iPhone/iPad (iOS)
1. Publique a aplicação em HTTPS.
2. Abra o endereço no Safari (não dentro de um navegador embutido de outro app).
3. Toque em **Compartilhar** → **Adicionar à Tela de Início** → **Adicionar**.

O iOS não oferece o mesmo prompt automático de instalação do Chrome/Android; por isso o app mostra instruções específicas para Safari. O ícone Apple Touch e metadados de web app estão incluídos.

## PWA e modo offline
- `public/manifest.webmanifest`: nome, ícones, cores, escopo e modo standalone.
- `public/sw.js`: service worker e cache do shell básico.
- `public/offline.html`: tela de contingência sem conexão.
- `public/icons/`: ícones Android e Apple.
- `src/components/pwa-register.tsx`: registro do service worker e aviso de instalação.

O modo offline é limitado ao shell e aos arquivos já armazenados em cache. Login, consultas, gravações e sincronização com Supabase exigem internet; o app não promete operações de banco offline.

## Módulos presentes na reconstrução
- Autenticação e sessão Supabase.
- Perfis, categorias, permissões e aprovação de associados.
- Jogadores e ranking.
- Partidas, confirmação, contestação e apuração administrativa.
- Desafios.
- Torneios, sorteio de chaves e resultados.
- Aulas e agenda.
- Convites, penalidades, notificações, auditoria e temporada.

## Atenção — ambiente de teste
Use somente o projeto Supabase Premium (`uvcvzmmkicuboktufyrx`). Use usuários e dados fictícios. O projeto não está certificado para produção.

A função Edge `signup` ainda não foi atualizada para chamar a RPC protegida `claim_bootstrap_owner`. Assim, o fluxo de primeiro administrador/bootstrap e cadastro não deve ser considerado pronto. Não exponha `service_role` no navegador; somente a chave pública deve estar em `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Consulte `TEST_PLAN.md` para o roteiro de testes por módulo e segurança.
