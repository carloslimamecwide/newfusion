// Mirror the static files copied by the production Dockerfile.
import { cpSync, existsSync } from "node:fs";

if (!existsSync(".next/standalone/server.js")) {
  throw new Error("Conclua npm run build antes de iniciar os testes no navegador.");
}
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
await import("../../.next/standalone/server.js");
