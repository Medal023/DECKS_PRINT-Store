# DECKS_PRINT Store — V0.9.0
Loja estática GitHub Pages com Supabase REST, catálogo, filtros, carrinho local, atacado por modelo e disponibilidade.

## Administração
Abra admin.html. Crie um usuário em Supabase Authentication > Users, depois autorize seu UUID em decks_admins via SQL Editor: insert into public.decks_admins(user_id) values ('UUID_DO_USUARIO'); Não conceda acesso a contas desconhecidas. Configure o WhatsApp e carregue imagens reais pelo painel. Login em memória; recarregar exige novo login. Estoque é informativo, não reservado pelo checkout. O pedido é enviado manualmente pelo cliente no WhatsApp; cliques não são vendas.

## Publicação
Settings > Pages > Source: GitHub Actions. Workflow Deploy store. Não há dependências de build. Somente chave publicável no frontend.

## Validação pendente
Login real, upload de fotos, checkout com número comercial e testes de navegador. O catálogo depende da disponibilidade do Supabase. Não há pagamento online.
