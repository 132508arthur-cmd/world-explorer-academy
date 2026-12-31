(() => {
  const SUPABASE_URL = "https://ymjanuxylovvbpllviiy.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Q3QKMdmqN8fPZJ7fZI0lYA_Ps61bEls";
  const BASIC_CHECKOUT = "https://pay.cakto.com.br/32htm4u";
  const client = window.supabase?.createClient(SUPABASE_URL, SUPABASE_KEY);

  const style = document.createElement("style");
  style.textContent = `
    #wea-access-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:20px;background:linear-gradient(135deg,#eef7ff,#fff8ec 55%,#f5edff);font-family:Nunito,system-ui,sans-serif;overflow:auto}
    #wea-access-gate *{box-sizing:border-box}
    .wea-auth-card{width:min(100%,460px);background:#fff;border:1px solid #e6e9f3;border-radius:26px;padding:28px;box-shadow:0 22px 70px #263c6a20;color:#26324b}
    .wea-auth-brand{font:800 25px 'Baloo 2',sans-serif;color:#4055a7;text-align:center;margin-bottom:5px}
    .wea-auth-sub{text-align:center;color:#68738c;margin:0 0 22px;line-height:1.5}
    .wea-auth-tabs{display:flex;gap:8px;background:#f2f4fa;padding:5px;border-radius:14px;margin-bottom:18px}
    .wea-auth-tabs button{flex:1;border:0;border-radius:10px;padding:11px;background:transparent;font:800 14px Nunito;cursor:pointer;color:#66708a}
    .wea-auth-tabs button.active{background:#fff;color:#4055a7;box-shadow:0 2px 8px #1e315015}
    .wea-auth-label{display:block;font-weight:800;font-size:13px;margin:12px 0 6px}
    .wea-auth-input{width:100%;border:1px solid #dce2ef;border-radius:12px;padding:13px 14px;font:600 15px Nunito;outline:none}
    .wea-auth-input:focus{border-color:#7184dc;box-shadow:0 0 0 3px #7184dc20}
    .wea-auth-submit{width:100%;border:0;border-radius:13px;padding:14px;margin-top:17px;background:linear-gradient(90deg,#5868ce,#7c55c7);color:#fff;font:900 15px Nunito;cursor:pointer}
    .wea-auth-message{margin-top:14px;padding:12px;border-radius:12px;background:#f3f6ff;color:#43517d;font-size:13px;line-height:1.5;display:none}
    .wea-auth-buy{display:block;text-align:center;margin-top:16px;color:#5362b8;font-weight:800;text-decoration:none}
    .wea-auth-foot{text-align:center;color:#8790a5;font-size:12px;margin-top:16px}
    .wea-auth-logout{border:0;background:#eef1fb;color:#4656a4;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer}
  `;
  document.head.appendChild(style);

  const gate = document.createElement("div");
  gate.id = "wea-access-gate";
  gate.innerHTML = `
    <section class="wea-auth-card" aria-live="polite">
      <div class="wea-auth-brand">🌎 World Explorer Academy</div>
      <p class="wea-auth-sub">Entre na sua conta para continuar sua aventura pelo mundo!</p>
      <div id="wea-auth-content">
        <div class="wea-auth-tabs"><button type="button" class="active" data-mode="login">Entrar</button><button type="button" data-mode="signup">Criar conta</button></div>
        <form id="wea-auth-form">
          <label class="wea-auth-label" for="wea-email">E-mail usado na compra</label>
          <input class="wea-auth-input" id="wea-email" type="email" autocomplete="email" required placeholder="voce@email.com">
          <label class="wea-auth-label" for="wea-password">Senha</label>
          <input class="wea-auth-input" id="wea-password" type="password" autocomplete="current-password" minlength="8" required placeholder="Mínimo de 8 caracteres">
          <button class="wea-auth-submit" id="wea-auth-submit" type="submit">Entrar na minha aventura</button>
          <button type="button" id="wea-reset" class="wea-auth-buy">Esqueci minha senha</button>
        </form>
        <div class="wea-auth-message" id="wea-auth-message"></div>
        <a class="wea-auth-buy" href="${BASIC_CHECKOUT}" target="_blank" rel="noopener">Conhecer o plano Basic</a>
        <p class="wea-auth-foot">O acesso é liberado após a confirmação do pagamento pela Cakto.</p>
      </div>
    </section>`;
  document.body.appendChild(gate);

  if (!client) {
    showMessage("Não foi possível carregar o sistema de login. Atualize a página em instantes.", true);
    return;
  }

  let mode = "login";
  const content = gate.querySelector("#wea-auth-content");
  const message = () => gate.querySelector("#wea-auth-message");
  function showMessage(text, error = false) {
    const el = message();
    if (!el) return;
    el.textContent = text;
    el.style.display = "block";
    el.style.background = error ? "#fff0ef" : "#f3f6ff";
    el.style.color = error ? "#a13f36" : "#43517d";
  }
  function setMode(next) {
    mode = next;
    content.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    content.querySelector("#wea-auth-submit").textContent = mode === "login" ? "Entrar na minha aventura" : "Criar minha conta";
    content.querySelector("#wea-password").autocomplete = mode === "login" ? "current-password" : "new-password";
    message().style.display = "none";
  }
  content.querySelectorAll("[data-mode]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));

  async function checkAccess(user) {
    const { data, error } = await client.from("entitlements")
      .select("plan,status,customer_email")
      .eq("user_id", user.id).maybeSingle();
    if (error) {
      showMessage("Não foi possível verificar seu acesso. Tente novamente.", true);
      return;
    }
    if (!data || data.status !== "active") {
      content.innerHTML = `
        <div style="text-align:center">
          <div style="font-size:42px">🎟️</div>
          <h2 style="font-family:'Baloo 2',sans-serif;margin:8px 0">Conta criada!</h2>
          <p style="color:#68738c;line-height:1.6">Ainda não encontramos uma compra aprovada vinculada a <b>${user.email}</b>. Use o mesmo e-mail informado no checkout. Se acabou de pagar, aguarde alguns instantes e entre novamente.</p>
          <button class="wea-auth-submit" id="wea-check-again">Verificar meu acesso</button>
          <button class="wea-auth-submit" id="wea-signout" style="background:#eef1fb;color:#4656a4;margin-top:9px">Sair da conta</button>
          <a class="wea-auth-buy" href="${BASIC_CHECKOUT}" target="_blank" rel="noopener">Conhecer o plano Basic</a>
        </div>`;
      content.querySelector("#wea-check-again").onclick = () => checkAccess(user);
      content.querySelector("#wea-signout").onclick = async () => { await client.auth.signOut(); location.reload(); };
      return;
    }
    document.body.dataset.weaPlan = data.plan;
    gate.remove();
    window.dispatchEvent(new CustomEvent("wea:access-ready", { detail: { plan: data.plan } }));
  }

  content.querySelector("#wea-auth-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = content.querySelector("#wea-email").value.trim().toLowerCase();
    const password = content.querySelector("#wea-password").value;
    const submit = content.querySelector("#wea-auth-submit");
    submit.disabled = true;
    submit.textContent = "Aguarde...";
    try {
      if (mode === "signup") {
        const { data, error } = await client.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session) {
          showMessage("Enviamos um e-mail de confirmação. Confirme seu endereço e depois entre aqui.");
        } else {
          await checkAccess(data.user);
        }
      } else {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await checkAccess(data.user);
      }
    } catch (error) {
      showMessage(error.message || "Não foi possível entrar. Confira os dados e tente novamente.", true);
    } finally {
      if (content.querySelector("#wea-auth-submit")) {
        submit.disabled = false;
        submit.textContent = mode === "login" ? "Entrar na minha aventura" : "Criar minha conta";
      }
    }
  });

  content.querySelector("#wea-reset").addEventListener("click", async () => {
    const email = content.querySelector("#wea-email").value.trim().toLowerCase();
    if (!email) return showMessage("Digite seu e-mail primeiro.", true);
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    showMessage(error ? error.message : "Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.", !!error);
  });

  client.auth.getSession().then(({ data, error }) => {
    if (error) return showMessage("Erro ao verificar a sessão. Atualize a página.", true);
    if (data.session?.user) checkAccess(data.session.user);
  });
})();