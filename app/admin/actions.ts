"use server";

export async function verifyAdminSecret(secret: string): Promise<boolean> {
  const adminSecret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET;
  if (!adminSecret) {
    console.warn("Neither ADMIN_SECRET nor NEXT_PUBLIC_ADMIN_SECRET is configured on the server.");
    return false;
  }
  return secret === adminSecret;
}
