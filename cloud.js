(() => {
  const config = window.CENTRAL_SUPABASE;
  if (!config?.url || !config?.publishableKey || !window.supabase?.createClient) return;
  const client = window.supabase.createClient(config.url, config.publishableKey);
  let user = null;
  window.centralCloud = {
    get user() { return user; },
    async init(onLogin) {
      const { data } = await client.auth.getSession();
      user = data.session?.user || null;
      client.auth.onAuthStateChange((_event, session) => {
        user = session?.user || null;
        if (user) setTimeout(() => onLogin(user), 0);
      });
      if (user) await onLogin(user);
      return user;
    },
    async sendLink(email) {
      return client.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
    },
    async read() {
      if (!user) throw new Error('Entre na sua conta primeiro.');
      const { data, error } = await client.from('study_data').select('payload').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      return data?.payload ?? null;
    },
    async write(payload) {
      if (!user) return;
      const { error } = await client.from('study_data').upsert({ user_id: user.id, payload, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
    async signOut() { await client.auth.signOut(); user = null; }
  };
})();
