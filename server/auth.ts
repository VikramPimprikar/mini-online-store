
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

export type PublicUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
};

const USERS_FILE = path.join(__dirname, "data", "users.json");

function getJwtSecret() {
  return process.env.JWT_SECRET || "development-secret-change-me";
}

function readUsers(): User[] {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(USERS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(usersList: User[]) {
  fs.mkdirSync(path.dirname(USERS_FILE), { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(usersList, null, 2), "utf-8");
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || "",
    address: user.address || "",
  };
}

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === normalizedEmail
  );

  if (existingUser) {
    return { error: "An account with this email already exists." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser: User = {
    id: Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    phone: "",
    address: "",
  };

  users.push(newUser);
  saveUsers(users);

  return {
    user: toPublicUser(newUser),
  };
}

export async function loginUser(email: string, password: string) {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find((item) => item.email === normalizedEmail);

  if (!user) {
    return { error: "Invalid email or password." };
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    return { error: "Invalid email or password." };
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    getJwtSecret(),
    { expiresIn: "1d" }
  );

  return {
    token,
    user: toPublicUser(user),
  };
}

export function verifyAuthToken(authHeader?: string): { id: number; email: string } | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (
      typeof decoded === "object" &&
      decoded !== null &&
      typeof decoded.id === "number" &&
      typeof decoded.email === "string"
    ) {
      return { id: decoded.id, email: decoded.email };
    }
    return null;
  } catch {
    return null;
  }
}

export function getUserById(userId: number): PublicUser | null {
  const users = readUsers();
  const user = users.find((item) => item.id === userId);
  return user ? toPublicUser(user) : null;
}

export function updateUserProfile(
  userId: number,
  updates: { name: string; email: string; phone: string; address: string }
) {
  const users = readUsers();
  const userIndex = users.findIndex((item) => item.id === userId);

  if (userIndex === -1) {
    return { error: "User not found.", status: 404 as const };
  }

  const normalizedEmail = updates.email.trim().toLowerCase();
  const emailTaken = users.some(
    (item) => item.id !== userId && item.email === normalizedEmail
  );

  if (emailTaken) {
    return {
      error: "An account with this email already exists.",
      status: 409 as const,
    };
  }

  users[userIndex] = {
    ...users[userIndex],
    name: updates.name.trim(),
    email: normalizedEmail,
    phone: updates.phone.trim(),
    address: updates.address.trim(),
  };

  saveUsers(users);

  return {
    user: toPublicUser(users[userIndex]),
  };
}
