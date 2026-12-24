import cors from "@fastify/cors";
import { asGlobalPlugin } from "../utils/plugin.ts";

export default asGlobalPlugin(async (app) => {
  const allowedOrigins = (
    process.env.CORS_ORIGINS ?? "http://localhost:3000,http://127.0.0.1:3000"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  await app.register(cors, {
    origin: allowedOrigins,
    credentials: true,
  });
});
