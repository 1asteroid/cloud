import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const AUTH_URL = "http://auth-service:5000/verify";

app.get("/", async (req, res) => {   // 🔹 "/products" o‘rniga "/"
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  const verify = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token })
  });

  const data = await verify.json();
  if (!data.valid) return res.status(401).json({ message: "Invalid token" });

  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 40 }
  ];

  res.json({ user: data.user, products });
});

app.listen(3000, () => console.log("Product service on port 3000"));
