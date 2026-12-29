// Ganti dengan kredensial proyek Supabase kamu saat sudah siap
const SUPABASE_URL = 'https://fedhefjlookjnmtahymj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_s4vx9Mmz0dSnGOmu83fcuQ_TZOOasg7';


const formLogin = document.getElementById('formLogin');
const inputEmail = document.getElementById('email');
const inputPassword = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const btnSubmitLogin = document.getElementById('btnSubmitLogin');
const pesanLogin = document.getElementById('pesanLogin');

togglePassword?.addEventListener('click', () => {
  const isPassword = inputPassword.type === 'password';
  inputPassword.type = isPassword ? 'text' : 'password';
  togglePassword.textContent = isPassword ? 'Sembunyikan' : 'Tampilkan';
});

const supabaseReady =
  window.supabase &&
  !SUPABASE_URL.includes('PROJECT-ANDA') &&
  !SUPABASE_ANON_KEY.includes('PUBLIC-ANON-KEY-ANDA');

const sb = supabaseReady
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

if (sb) {
  sb.auth.getSession().then(({ data }) => {
    if (data.session) {
      window.location.href = 'pendataan.html';
    }
  });
}

formLogin?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = inputEmail.value.trim();
  const password = inputPassword.value;

  pesanLogin.className = 'auth-status';
  pesanLogin.textContent = 'Memeriksa kredensial...';
  btnSubmitLogin.disabled = true;

  if (!sb) {
    // Mode pratinjau UI sebelum Supabase dihubungkan
    pesanLogin.classList.add('is-info');
    pesanLogin.textContent =
      'UI login siap. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di login.js untuk mengaktifkan autentikasi asli.';
    btnSubmitLogin.disabled = false;
    return;
  }

  const { error } = await sb.auth.signInWithPassword({ email, password });

  if (error) {
    pesanLogin.classList.add('is-error');
    pesanLogin.textContent = 'Email atau kata sandi tidak sesuai.';
    btnSubmitLogin.disabled = false;
    return;
  }

  pesanLogin.classList.add('is-success');
  pesanLogin.textContent = 'Berhasil masuk. Mengalihkan...';
  window.location.href = 'pendataan.html';
});
