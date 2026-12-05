
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productsData from "./data/products.json";
import { Product } from "./types";
import {registerUser, loginUser} from "./auth";

// Load environment variables from .env
dotenv.config();

// Create the Express application
const app = express();

// Read the port from .env
const PORT = process.env.PORT || 4000;

// Allow requests from our React frontend
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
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



// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
