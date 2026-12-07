import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getPool } from "./db";

export type PublicUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
};

type UserRow = {
  id: string; // BIGINT comes back from pg as a string
  name: string;
  email: string;
  phone: string;
  address: string;
};

// Never select password_hash here: these columns are safe to send to the client.
const PUBLIC_COLUMNS = "id, name, email, phone, address";
const DUPLICATE_EMAIL = "An account with this email already exists.";

const getJwtSecret = () =>
  process.env.JWT_SECRET || "development-secret-change-me";

function toPublicUser(row: UserRow): PublicUser {
  return {
    id: Number(row.id),
    name: row.name,
    email: row.email,
    phone: row.phone || "",
    address: row.address || "",
  };
}

// PostgreSQL error 23505 = unique constraint violation (email already taken).
function isUniqueViolation(err: unknown) {
  return typeof err === "object" && err !== null && (err as { code?: string }).code === "23505";
}

export async function registerUser(name: string, email: string, password: string) {
  email = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const { rows } = await getPool().query<UserRow>(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING ${PUBLIC_COLUMNS}`,
      [name.trim(), email, passwordHash]
    );
    return { user: toPublicUser(rows[0]) };
  } catch (err) {
    if (isUniqueViolation(err)) return { error: DUPLICATE_EMAIL };
    throw err;
  }
}

export async function loginUser(email: string, password: string) {
  email = email.trim().toLowerCase();
  const { rows } = await getPool().query<UserRow & { password_hash: string }>(
    `SELECT ${PUBLIC_COLUMNS}, password_hash FROM users WHERE email = $1`,
    [email]
  );
  const row = rows[0];

  if (!row || !(await bcrypt.compare(password, row.password_hash)))
    return { error: "Invalid email or password." };

  const user = toPublicUser(row);
  const token = jwt.sign(
    { id: user.id, email: user.email },
    getJwtSecret(),
    { expiresIn: "1d" }
  );

  return { token, user };
}

export function verifyAuthToken(authHeader?: string): { id: number; email: string } | null {
  if (!authHeader?.startsWith("Bearer ")) return null;

  try {
    const decoded = jwt.verify(authHeader.slice(7).trim(), getJwtSecret());

    return typeof decoded === "object" &&
      decoded !== null &&
      typeof decoded.id === "number" &&
      typeof decoded.email === "string"
      ? { id: decoded.id, email: decoded.email }
      : null;
  } catch {
    return null;
  }
}

export async function getUserById(userId: number): Promise<PublicUser | null> {
  const { rows } = await getPool().query<UserRow>(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [userId]
  );
  return rows[0] ? toPublicUser(rows[0]) : null;
}

export async function updateUserProfile(
  userId: number,
  updates: { name: string; email: string; phone: string; address: string }
) {
  const email = updates.email.trim().toLowerCase();

  try {
    const { rows } = await getPool().query<UserRow>(
      `UPDATE users
       SET name = $1, email = $2, phone = $3, address = $4
       WHERE id = $5
       RETURNING ${PUBLIC_COLUMNS}`,
      [updates.name.trim(), email, updates.phone.trim(), updates.address.trim(), userId]
    );

    if (!rows[0]) return { error: "User not found.", status: 404 as const };
    return { user: toPublicUser(rows[0]) };
  } catch (err) {
    if (isUniqueViolation(err)) return { error: DUPLICATE_EMAIL, status: 409 as const };
    throw err;
  }
}
