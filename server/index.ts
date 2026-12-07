
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productsData from "./data/products.json";
import { Product } from "./types";
import {
  registerUser,
  loginUser,
  verifyAuthToken,
  getUserById,
  updateUserProfile,
} from "./auth";
import { initDb } from "./db";

// Load environment variables from .env
dotenv.config();

// Create the Express application
const app = express();

// Read the port from .env
const PORT = process.env.PORT || 4000;

// Only these frontends may call the API:
// - the production Vercel site and the local Vite dev server (always allowed)
// - any extra origins in CLIENT_URL, comma-separated
//   (e.g. "https://mini-online-store-fss5.vercel.app,https://my-preview.vercel.app")
// Quotes and trailing slashes are removed because browsers send the bare origin.
const defaultOrigins = [
  "https://mini-online-store-fss5.vercel.app",
  "http://localhost:5173",
];

const allowedOrigins = [
  ...new Set(
    [...defaultOrigins, ...(process.env.CLIENT_URL ?? "").split(",")]
      .map((origin) => origin.trim().replace(/^["']|["']$/g, "").replace(/\/+$/, ""))
      .filter(Boolean)
  ),
];

console.log("CORS allowed origins:", allowedOrigins.join(", "));

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// Allow Express to read JSON request bodies
app.use(express.json());

// Test API route
app.get("/api/health", (_req, res) => {
  res.json({
    message: "Mini Online Store API is running",
  });
});


const products: Product[] = productsData;

// Get all products
app.get("/api/products", (_req, res) => {
  res.json(products);
});

// Get one product using its ID
app.get("/api/products/:id", (req, res) => {
  const productId = Number(req.params.id);

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    res.status(404).json({
      message: "Product not found",
    });
    return;
  }

  res.json(product);
});


app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() ||
    !email.trim() ||
    password.length < 8
  ) {
    res.status(400).json({
      message: "Enter your name and email, and use a password with at least 8 characters.",
    });
    return;
  }

  const result = await registerUser(name, email, password);

  if ("error" in result) {
    res.status(409).json({ message: result.error });
    return;
  }

  res.status(201).json(result);
});

app.post("/api/auth/signin", async (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    res.status(400).json({
      message: "Please enter your email and password.",
    });
    return;
  }

  const result = await loginUser(email, password);

  if ("error" in result) {
    res.status(401).json({ message: result.error });
    return;
  }

  res.json(result);
});

app.get("/api/profile", async (req, res) => {
  const decoded = verifyAuthToken(req.headers.authorization);

  if (!decoded) {
    res.status(401).json({ message: "Please sign in to view your profile." });
    return;
  }

  const user = await getUserById(decoded.id);

  if (!user) {
    res.status(404).json({ message: "User not found." });
    return;
  }

  res.json({ user });
});

app.put("/api/profile", async (req, res) => {
  const decoded = verifyAuthToken(req.headers.authorization);

  if (!decoded) {
    res.status(401).json({ message: "Please sign in to update your profile." });
    return;
  }

  const { name, email, phone = "", address = "" } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof address !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    res.status(400).json({
      message: "Please enter a valid full name and email address.",
    });
    return;
  }

  const result = await updateUserProfile(decoded.id, {
    name,
    email,
    phone,
    address,
  });

  if ("error" in result) {
    res.status(result.status ?? 400).json({ message: result.error });
    return;
  }

  res.json(result);
});

// Unexpected errors (e.g. database unreachable): log the full error, reply with JSON
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server. Please try again." });
});

// Create the users table if needed, then start the server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1);
  });
