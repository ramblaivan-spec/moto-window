"use client";

import { useEffect } from "react";
import { registrar } from "../lib/eventos";

// No dibuja nada: solo anota que se ha visto esta página.
export default function RegistrarVista({ evento }) {
  useEffect(() => {
    registrar(evento, null, true);
  }, [evento]);
  return null;
}
