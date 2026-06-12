export default function RegisterPage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Register Page</h1>

      <p>
        Bu sayfa yeni kullanıcı kayıt işlemleri için oluşturulmuştur.
      </p>

      <div>
        <label>Ad Soyad</label>
        <br />
        <input type="text" />
      </div>

      <br />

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

      <button>Kayıt Ol</button>
    </main>
  );
}