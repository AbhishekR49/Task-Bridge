import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "lucide-react": fileURLToPath(new URL("./src/lib/icons.jsx", import.meta.url)),
    },
  },
});
