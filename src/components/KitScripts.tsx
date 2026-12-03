"use client";

import { useEffect } from "react";

const modules = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

/**
 * Os scripts do kit mexem no DOM (menu do celular, momento de rolagem,
 * diagrama). Carregá-los só depois da hidratação evita que o React encontre
 * um DOM diferente do HTML exportado e o recrie, desfazendo o que eles fizeram.
 */
export function KitScripts() {
  useEffect(() => {
    const w = window as typeof window & { __kitLoaded?: boolean };
    if (w.__kitLoaded) return;
    w.__kitLoaded = true;
    for (const src of modules) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
