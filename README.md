# DECKS_PRINT Store — V0.0.1
Loja estática, catálogo, busca, filtros, carrinho local e checkout WhatsApp.

## Configuração
Edite config.js: whatsapp deve conter 55 + DDD + número; image deve apontar para uma foto real (ex.: images/bahia.webp). Os modelos e preços iniciais são exemplos a confirmar. Nenhuma foto real foi adicionada. O checkout permanece bloqueado enquanto o número não for configurado.

## Publicação
Settings > Pages > Build and deployment > Source: GitHub Actions. Execute o workflow Deploy store na aba Actions. Também pode usar Deploy from a branch, main, /(root), se preferir sem workflow.

## Limitações
Não há banco de dados, login administrativo nem controle de estoque nesta versão. Não coleta pagamentos nem confirma pedidos; o cliente envia a mensagem no WhatsApp. Carrinho salvo no navegador. Não inclua chaves privadas no repositório público.
