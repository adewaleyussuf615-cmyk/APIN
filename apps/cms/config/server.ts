import type { ConfigContext } from "./types";

export default ({ env }: ConfigContext) => ({
  host: env("STRAPI_HOST", "0.0.0.0"),
  port: env.int("STRAPI_PORT", 1337),
  app: {
    keys: env.array("APP_KEYS"),
  },
});
