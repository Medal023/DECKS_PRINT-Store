# DECKS_PRINT Store — V0.9.0
Loja estática GitHub Pages com Supabase REST, catálogo, filtros, carrinho local, atacado por modelo e disponibilidade.

## Administração
Abra admin.html. Crie um usuário em Supabase Authentication > Users, depois autorize seu UUID em decks_admins via SQL Editor: insert into public.decks_admins(user_id) values ('UUID_DO_USUARIO'); Não conceda acesso a contas desconhecidas. Configure o WhatsApp e carregue imagens reais pelo painel. Login em memória; recarregar exige novo login. Estoque é informativo, não reservado pelo checkout. O pedido é enviado manualmente pelo cliente no WhatsApp; cliques não são vendas.

## Publicação
Settings > Pages > Source: GitHub Actions. Workflow Deploy store. Não há dependências de build. Somente chave publicável no frontend.

## Validação pendente
Login real, upload de fotos, checkout com número comercial e testes de navegador. O catálogo depende da disponibilidade do Supabase. Não há pagamento online.

## V1.1 RC — Authentication
Admin: create/invite the confirmed owner in Authentication > Users and authorize only their UUID in decks_admins. First access uses email OTP, TOTP enrollment, then password. Existing factors are required on recovery. RLS requires aal2 for administration. Native Auth password change/recovery policy must also be independently validated; this UI alone cannot enforce dual-factor password resets against direct Auth API calls. Configure email templates with {{ .Token }}, custom SMTP and Google provider/allowed redirect URL before testing customer login. SMS not enabled. Customer account sync uses latest saved cart (no automatic merge), favorites and self-reported checkout clicks, not confirmed orders. Session in memory, reauthentication required after reload. No secrets in GitHub.

## Admin Premium V2.0 RC
New responsive sidebar, product tabs, bulk visibility, gallery, inventory, production with private models, manual orders, customer sync listing, cost calculator, local theme, catalog JSON export and audit events. Existing admin MFA retained. New private tables require AAL2 + authorized UUID. Production files use private signed links. Public gallery, colors and lead time supported. Admin preferences other than WhatsApp/banner are internal only. No automatic WhatsApp order ingestion, inventory reservation, full backup/restore, category rename/delete or automated browser tests yet. Client OTP/Google configuration and server-side password recovery security remain pending. Verify all UI flows using an authorized account before stable release.
