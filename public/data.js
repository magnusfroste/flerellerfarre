/* Fler eller färre? – uppgifterna. Handskrivna, kontrolleras av verify.cjs.
 * Nivå 1: två högar, 1–5 nötter, minst två skillnad, alltid flest.
 * Nivå 2: två högar, 4–8 nötter, en skillnad, flest och färst varvat.
 * Nivå 3: tre högar, 3–12 nötter, flest och färst varvat.
 * Ingen uppgift har två högar med samma antal.
 */
window.FLER = {
  FRAGA: {
    fler: 'Vilken hög har flest nötter?',
    farre: 'Vilken hög har färst nötter?'
  },
  RATT: {
    fler: 'Rätt! Här är flest.',
    farre: 'Rätt! Här är färst.'
  },
  HINT: {
    fler: 'Här är flest. Prova den högen.',
    farre: 'Här är färst. Prova den högen.'
  },
  FEL: 'Titta noga. Räkna nötterna och försök igen.',
  NIVA: {
    1: [
      { antal: [1, 4], typ: 'fler' },
      { antal: [5, 2], typ: 'fler' },
      { antal: [3, 5], typ: 'fler' },
      { antal: [2, 4], typ: 'fler' },
      { antal: [4, 1], typ: 'fler' }
    ],
    2: [
      { antal: [6, 5], typ: 'fler' },
      { antal: [4, 5], typ: 'farre' },
      { antal: [8, 7], typ: 'fler' },
      { antal: [5, 6], typ: 'farre' },
      { antal: [7, 8], typ: 'fler' }
    ],
    3: [
      { antal: [3, 7, 10], typ: 'fler' },
      { antal: [9, 4, 6], typ: 'farre' },
      { antal: [12, 8, 5], typ: 'fler' },
      { antal: [6, 11, 9], typ: 'farre' },
      { antal: [7, 10, 12], typ: 'fler' }
    ]
  }
};
