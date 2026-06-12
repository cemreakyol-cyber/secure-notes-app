import jwt from "jsonwebtoken";

/*
  JWT oluşturma fonksiyonu.
  Kullanıcı giriş yaptıktan sonra token üretir.
*/

export function generateToken(userId: string) {
  return jwt.sign(
    { userId },
    "super-secret-key",
    {
      expiresIn: "1h",
    }
  );
}