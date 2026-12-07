import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
};

export type PublicUser = Omit<User, "password"> & {
  phone: string;
  address: string;
};

const USERS_FILE = path.join(__dirname, "data", "users.json");
const getJwtSecret = () =>
  process.env.JWT_SECRET || "development-secret-change-me";

function readUsers(): User[] {
  try {
    const data = fs.readFileSync(USERS_FILE, "utf-8");
    const users: unknown = JSON.parse(data);
    return Array.isArray(users) ? users as User[] : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  fs.mkdirSync(path.dirname(USERS_FILE), { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function toPublicUser(user: User): PublicUser {
  const { password, ...publicUser } = user;
  return {
    ...publicUser,
    phone: user.phone || "",
    address: user.address || "",
  };
}

export async function registerUser(name: string, email: string, password: string) {
  const users = readUsers();
  email = email.trim().toLowerCase();

  if (users.some(user => user.email === email))
    return { error: "An account with this email already exists." };

  const user: User = {
    id: Date.now(),
    name: name.trim(),
    email,
    password: await bcrypt.hash(password, 10),
    phone: "",
    address: "",
  };

  users.push(user);
  saveUsers(users);
  return { user: toPublicUser(user) };
}

export async function loginUser(email: string, password: string) {
  email = email.trim().toLowerCase();
  const user = readUsers().find(user => user.email === email);

  if (!user || !(await bcrypt.compare(password, user.password)))
    return { error: "Invalid email or password." };

  const token = jwt.sign(
    { id: user.id, email: user.email },
    getJwtSecret(),
    { expiresIn: "1d" }
  );

  return { token, user: toPublicUser(user) };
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

export function getUserById(userId: number): PublicUser | null {
  const user = readUsers().find(user => user.id === userId);
  return user ? toPublicUser(user) : null;
}

export function updateUserProfile(
  userId: number,
  updates: { name: string; email: string; phone: string; address: string }
) {
  const users = readUsers();
  const index = users.findIndex(user => user.id === userId);

  if (index === -1) return { error: "User not found.", status: 404 as const };

  const email = updates.email.trim().toLowerCase();
  if (users.some(user => user.id !== userId && user.email === email))
    return { error: "An account with this email already exists.", status: 409 as const };

  users[index] = {
    ...users[index],
    name: updates.name.trim(),
    email,
    phone: updates.phone.trim(),
    address: updates.address.trim(),
  };

  saveUsers(users);
  return { user: toPublicUser(users[index]) };
}
