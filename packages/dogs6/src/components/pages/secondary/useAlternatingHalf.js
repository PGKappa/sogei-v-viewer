import { useEffect, useState } from "react";

// Le tabelle a 8 corridori non entrano in una sola schermata: si mostrano a
// metà, alternando la prima e la seconda ogni `intervalMs` millisecondi.
// Restituisce 0 per la prima metà e 1 per la seconda.
export default function useAlternatingHalf(intervalMs) {
  const [half, setHalf] = useState(0);
  // Senza durata valida (es. pagina non trovata) si alterna ogni 5 secondi.
  if (!(intervalMs > 0)) intervalMs = 5000;

  useEffect(() => {
    const id = setInterval(() => setHalf((h) => 1 - h), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return half;
}
