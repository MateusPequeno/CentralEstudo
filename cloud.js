(() => {
  const cfg = window.CENTRAL_SUPABASE;
  if (!cfg?.url || !cfg?.publishableKey || !window.supabase?.createClient) return;
  const client = window.supabase.createClient(cfg.url, cfg.publishableKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  window.centralCloud = {
    async read() {
      const { data, error } = await client.from('shared_study_data').select('payload').eq('id', 1).maybeSingle();
      if (error) throw error;
      return data?.payload ?? null;
    },
    async write(payload) {
      const { error } = await client.from('shared_study_data').upsert({ id: 1, payload, updated_at: new Date().toISOString() });
      if (error) throw error;
    }
  };
})();
