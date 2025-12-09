import express from "express";
import dotenv from "dotenv";
import axios from "axios";
import { shopifyApi, ApiVersion } from "@shopify/shopify-api";

dotenv.config();

const app = express();
app.use(express.json());

// Inicializar Shopify API
const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET,
  scopes: ["read_products", "write_products"],
  hostName: process.env.SHOPIFY_APP_URL.replace("https://", ""),
  apiVersion: ApiVersion.October24,
});

// Ruta para probar la app
app.get("/", (req, res) => {
  res.send("Shopify App funcionando correctamente");
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
