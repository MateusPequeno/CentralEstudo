(() => {
  const cfg = window.CENTRAL_SUPABASE;
  if (!cfg?.url || !cfg?.publishableKey || !window.supabase?.createClient) return;
  const client = window.supabase.createClient(cfg.url, cfg.publishableKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  window.centralCloud = {
    async read() {
      const { data, error } = await client.from('shared_study_data').select('payload,updated_at').eq('id', 1).maybeSingle();
      if (error) throw error;
      return data ? { payload: data.payload, updatedAt: data.updated_at } : null;
    },
    async write(payload) {
      const updatedAt = new Date().toISOString();
      const { error } = await client.from('shared_study_data').upsert({ id: 1, payload, updated_at: updatedAt });
      if (error) throw error;
      return updatedAt;
    }
  };
})();
