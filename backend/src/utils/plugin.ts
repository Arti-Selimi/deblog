import type { FastifyPluginAsync, FastifyPluginOptions } from "fastify";

const SKIP_OVERRIDE = Symbol.for("skip-override");

export function asGlobalPlugin<Options extends FastifyPluginOptions = FastifyPluginOptions>(
  plugin: FastifyPluginAsync<Options>,
): FastifyPluginAsync<Options> {
  return Object.assign(plugin, { [SKIP_OVERRIDE]: true });
}
