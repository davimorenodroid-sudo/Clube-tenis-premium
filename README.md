# Clube Tênis Premium

Base Next.js 15 + React 19 + Supabase, com identidade visual verde, marfim e dourado.

## Configuração
1. Execute `npm install`.
2. Copie `.env.example` para `.env.local` e informe a URL e a chave pública (anon/publishable) do projeto Supabase Premium.
3. Execute `npm run dev` para desenvolvimento ou `npm run build` para validar a compilação.

## Estado desta entrega
O repositório contém a estrutura inicial, configuração do projeto, manifesto PWA, identidade visual e tela inicial de autenticação. Os módulos de jogadores, ranking, partidas, desafios, torneios, agenda e administração ainda precisam ser integrados e testados antes de produção.

## Segurança
Não inclua a chave `service_role` no frontend ou em variáveis `NEXT_PUBLIC_*`. A função Edge `signup` do projeto Supabase Premium ainda precisa ser atualizada e testada antes de habilitar cadastro.
