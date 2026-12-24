import { extractTokenFromRequest, verifyToken } from "../utils/auth.ts";
import { asGlobalPlugin } from "../utils/plugin.ts";

declare module "fastify" {
  interface FastifyRequest {
    userId: string | null;
  }
}

export default asGlobalPlugin(async (app) => {
  app.decorateRequest("userId", null);

  app.addHook("onRequest", async (request) => {
    const token = extractTokenFromRequest(request);
    const payload = token ? verifyToken(token) : null;
    request.userId = payload?.sub ?? null;
  });
});
