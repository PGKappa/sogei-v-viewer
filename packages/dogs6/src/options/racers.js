// Numero di corridori di un evento e classe CSS sul <body> che seleziona la
// grafica: "racers-6" (default) oppure "racers-8".
//
// Le pagine delle quote (MAIN, SECONDARY, TRIFECTA) mostrano l'evento
// corrente, VIDEO e RESULTS l'evento precedente: ogni pagina applica la
// classe dell'evento che mostra, perché i due possono avere un numero di
// corridori diverso.

export const RACERS_LAYOUTS = [6, 8];
const DEFAULT_RACERS = 6;

export function countRacers(event) {
  if (!event) return 0;
  if (event.racers && event.racers.length) return event.racers.length;
  const winner = event.odds && event.odds.winner;
  return winner ? Object.keys(winner).length : 0;
}

// Layout da usare per un numero di corridori: 7 o più usano quello a 8.
export function racersLayout(count) {
  if (!count) return DEFAULT_RACERS;
  return count > 6 ? 8 : 6;
}

export function racersLayoutOf(event) {
  return racersLayout(countRacers(event));
}

// Under/over sul numero del primo arrivato: 3.5 con 6 corridori, 4.5 con 8.
// Restituisce il numero più alto che vale "under".
export function underMaxNumber(layout) {
  return layout === 8 ? 4 : 3;
}

export function applyRacersClass(layout) {
  const body = document.body;
  if (!body || !body.classList) return;
  RACERS_LAYOUTS.forEach((n) => {
    if (n !== layout) body.classList.remove(`racers-${n}`);
  });
  body.classList.add(`racers-${layout}`);
}
