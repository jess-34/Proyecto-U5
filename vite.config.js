import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const proyecto = defineConfig({
  base: "/Proyecto-U5/",
  plugins: [react()]
});

export default proyecto;