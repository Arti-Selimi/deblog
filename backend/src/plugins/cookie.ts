import cookie from "@fastify/cookie";
import { asGlobalPlugin } from "../utils/plugin.ts";

export default asGlobalPlugin(async (app) => {
  await app.register(cookie);
});
