import bcrypt from "bcryptjs";

/*
  Kullanıcı şifrelerini güvenli şekilde saklamak için
  bcrypt kullanılır.
*/

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 10);
}