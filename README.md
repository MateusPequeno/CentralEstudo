# CentralEstudosPeq

Aplicação estática para registrar sessões, revisões, cadernos e o ciclo de estudos. Os dados sincronizam por conta Supabase.

## Cloudflare Workers (deploy automático por Git)

Conecte este repositório ao Cloudflare Workers Builds. O `wrangler.jsonc` configura os arquivos estáticos na raiz. Use `npx wrangler deploy` como build/deploy command, sem build command adicional.

O app usa `supabase-config.js` com a chave publishable do Supabase, destinada ao navegador. A segurança dos dados é aplicada por RLS no Supabase.
