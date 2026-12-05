
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

export const users: User[] = [];

const JWT_SECRET = process.env.JWT_SECRET || "development-secret-change-me";

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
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
  };

  users.push(newUser);

  return {
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  };
}

export async function loginUser(email: string, password: string) {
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
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}
