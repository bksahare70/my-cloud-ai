// MY CLOUD AI — Supabase Client + Live Session
(function () {
  const cfg = window.MY_CLOUD_CONFIG || {};
  const valid = cfg.supabaseUrl && cfg.supabaseAnonKey &&
    !cfg.supabaseUrl.includes("YOUR-PROJECT") &&
    !cfg.supabaseAnonKey.includes("YOUR_SUPABASE");

  window.MY_CLOUD = {
    ready: !!valid,
    client: null,
    user: null,
    error: null
  };

  if (!valid) {
    window.MY_CLOUD.error = "Supabase configuration missing.";
    document.dispatchEvent(new Event("mycloud-ready"));
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = async function () {
    try {
      const sb = window.supabase.createClient(
        cfg.supabaseUrl,
        cfg.supabaseAnonKey
      );

      window.MY_CLOUD.client = sb;

      sb.auth.onAuthStateChange((event, session) => {
        window.MY_CLOUD.user = session?.user || null;
        document.dispatchEvent(new CustomEvent("mycloud-auth-change", {
          detail: {
            event,
            user: window.MY_CLOUD.user
          }
        }));
      });

      const { data, error } = await sb.auth.getSession();
      if (error) throw error;

      window.MY_CLOUD.user = data.session?.user || null;
      document.dispatchEvent(new Event("mycloud-ready"));
    } catch (err) {
      window.MY_CLOUD.error = err.message || "Cloud initialization failed.";
      console.error("MY CLOUD AI:", err);
      document.dispatchEvent(new Event("mycloud-ready"));
    }
  };

  script.onerror = function () {
    window.MY_CLOUD.error = "Supabase library could not load.";
    document.dispatchEvent(new Event("mycloud-ready"));
  };

  document.head.appendChild(script);
})();
