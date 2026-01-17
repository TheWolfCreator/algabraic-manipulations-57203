import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(
  "/",
  createProxyMiddleware({
    target: "https://hianime.to", // CHANGE THIS
    changeOrigin: true,
    secure: true,
    ws: true
  })
);

app.listen(3000, () => {
  console.log("Proxy running at http://localhost:3000");
});
