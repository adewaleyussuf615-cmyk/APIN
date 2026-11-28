import type { ConfigContext } from "./types";

export default ({ env }: ConfigContext) => ({
  secrets: { encryptionKey: env("ENCRYPTION_KEY") },
  auth: {
    secret: env("ADMIN_JWT_SECRET"),
  },
  apiToken: {
    salt: env("API_TOKEN_SALT"),
  },
  transfer: {
    token: {
      salt: env("TRANSFER_TOKEN_SALT"),
    },
  },
});
