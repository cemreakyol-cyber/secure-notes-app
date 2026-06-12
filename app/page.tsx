export default function Home() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Secure Notes App</h1>

      <p>
        Bu proje yazılım güvenliği best practice'lerini göstermek için
        geliştirilmiştir.
      </p>

      <h2>Uygulanan Güvenlik Önlemleri</h2>

      <ul>
        <li>JWT Authentication</li>
        <li>Password Hashing (bcrypt)</li>
        <li>Authorization</li>
        <li>Input Validation (Zod)</li>
        <li>SQL Injection Koruması</li>
        <li>XSS Koruması</li>
        <li>CSRF Koruması</li>
      </ul>
    </main>
  );
}

