import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const base =
    env.VITE_BASE || (mode === "portfolio" ? "/traveler-weather/" : "/");

  return {
    base,
    plugins: [react(), tailwindcss()],
    server: {
      host: "127.0.0.1",
      port: 3003,
      strictPort: false,
    },
    test: {
      environment: "node",
      include: ["src/tests/**/*.test.ts"],
    },
  };
});
