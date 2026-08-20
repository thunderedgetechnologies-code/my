import bcrypt from "bcryptjs";
import { getAdminAccount } from "@/lib/store";

export async function verifyAdminCredentials(
  username: string,
  password: string,
) {
  const account = getAdminAccount();
  if (username.trim().toLowerCase() !== account.username.toLowerCase()) {
    return false;
  }
  return bcrypt.compare(password, account.passwordHash);
}
