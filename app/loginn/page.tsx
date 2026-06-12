export default function LoginPage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Login Page</h1>

      <p>
        Kullanıcı giriş ekranı.
      </p>

      {/* JWT Authentication kullanılacaktır */}
      <div>
        <label>E-posta</label>
        <br />
        <input type="email" />
      </div>

      <br />

      <div>
        <label>Şifre</label>
        <br />
        <input type="password" />
      </div>

      <br />

      <button>Giriş Yap</button>
    </main>
  );
}