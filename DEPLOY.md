# Sincronização entre dispositivos

O app atualmente grava os dados no navegador. Para habilitar a sincronização, é preciso criar um projeto Supabase e publicar a pasta no Cloudflare Pages.

1. No Supabase, crie um projeto e execute `supabase-schema.sql` no SQL Editor.
2. Em Authentication, habilite login por e-mail (magic link).
3. Copie `supabase-config.example.js` para `supabase-config.js` e preencha Project URL e publishable/anon key.
4. Publique os arquivos do diretório no Cloudflare Pages.

Não publique nem compartilhe uma chave `service_role`. O esquema usa RLS e cada usuário só acessa sua própria linha.

O app ainda precisa da camada de autenticação/sincronização Supabase antes que os dados sejam enviados à nuvem. Os valores do projeto e a conta Cloudflare são específicos do usuário e não existem neste workspace.
