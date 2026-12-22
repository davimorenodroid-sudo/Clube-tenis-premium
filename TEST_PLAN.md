# Plano de testes — Clube Tênis Premium

## Antes de começar
- Use somente o projeto Supabase Premium (`uvcvzmmkicuboktufyrx`), nunca o projeto azul de produção.
- Crie contas de teste e dados fictícios. Não use dados reais de associados.
- Configure `.env.local` com `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Nunca coloque `service_role` em variável `NEXT_PUBLIC_*` nem no navegador.
- A Edge Function `signup` ainda precisa ser atualizada para chamar `claim_bootstrap_owner`; portanto, não considere o fluxo de primeiro administrador/cadastro validado até essa correção.

## Execução local
```bash
npm install
npm run dev
```
Abra http://localhost:3000. Para validação de compilação, execute `npm run build`.

## Checklist funcional

### 1. Autenticação e sessão
- [ ] Login com credenciais válidas.
- [ ] Login com senha incorreta apresenta erro sem encerrar a aplicação.
- [ ] Logout encerra a sessão.
- [ ] Atualizar a página mantém sessão válida.
- [ ] Usuário sem perfil ativo não acessa operações restritas.
- [ ] Primeiro administrador/bootstrap: testar somente após corrigir e implantar a Edge Function `signup`.

### 2. Perfis e associados
- [ ] Listagem de jogadores ativos.
- [ ] Administrador visualiza cadastros pendentes.
- [ ] Aprovar cadastro pendente.
- [ ] Rejeitar cadastro pendente.
- [ ] Alterar categoria e papel conforme permissões.
- [ ] Solicitar alteração de categoria e resolver como administrador.
- [ ] Conferir que usuário comum não consegue executar ações administrativas.

### 3. Ranking e temporada
- [ ] Ranking ordenado por pontuação.
- [ ] Perfil fora do ranking não aparece na classificação.
- [ ] Pontuação é atualizada após resultado válido.
- [ ] Encerramento de temporada bloqueado para não administrador.
- [ ] Temporada seguinte apresenta estado esperado.

### 4. Partidas
- [ ] Registrar partida e adversário.
- [ ] Oponente confirma resultado.
- [ ] Oponente contesta resultado.
- [ ] Mensagens/comentários da partida aparecem para os participantes.
- [ ] Administrador apura partida contestada ou pendente de apuração.
- [ ] Verificar notificações e atualização de ranking.
- [ ] Verificar expiração automática de partidas aguardando confirmação (job cron).

### 5. Desafios
- [ ] Criar desafio.
- [ ] Destinatário aceita.
- [ ] Destinatário recusa.
- [ ] Desafio antigo expira conforme regra automática.
- [ ] Conferir notificações para os participantes.

### 6. Torneios
- [ ] Administrador cria torneio de simples.
- [ ] Administrador cria torneio de duplas.
- [ ] Sortear chaves.
- [ ] Conferir folgas/byes e confrontos.
- [ ] Lançar resultado e avançar vencedor.
- [ ] Confirmar bloqueio de ações para não administrador.

### 7. Aulas e agenda
- [ ] Professor cria aula.
- [ ] Aluno visualiza agenda.
- [ ] Aluno confirma aula.
- [ ] Aluno cancela aula conforme regra.
- [ ] Conferir permissões e notificações.

### 8. Administração
- [ ] Gerar convite.
- [ ] Revogar convite.
- [ ] Aplicar penalidade.
- [ ] Conferir auditoria.
- [ ] Marcar notificações como lidas.
- [ ] Confirmar que funções administrativas recusam usuário sem papel adequado.

### 9. Segurança e regressão
- [ ] `anon` não executa RPCs administrativas.
- [ ] `authenticated` não executa `tick` nem `claim_bootstrap_owner` diretamente.
- [ ] Nenhum segredo `service_role` aparece no bundle ou nas variáveis públicas.
- [ ] RLS impede leitura/escrita de dados de terceiros fora das regras.
- [ ] App antigo azul e projeto Supabase antigo permanecem sem alterações.

## Registro de resultados
Para cada item, registre: aprovado/reprovado, usuário de teste, dados usados, horário, erro observado e evidência (sem expor senhas ou tokens).

## Limitações conhecidas desta entrega
Esta é uma reconstrução inicial do frontend. Os fluxos dependem de RPCs, políticas RLS, colunas e regras do banco. A integração completa ainda precisa ser exercitada no ambiente Premium. A Edge Function `signup` não foi atualizada; o fluxo de bootstrap/cadastro não está pronto para ser considerado aprovado. Não publicar em produção com base apenas neste pacote.
