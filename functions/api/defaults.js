import { DEMO } from '../../src/defaults.js';
import { json } from '../../src/http.js';

// Conteúdo ainda demonstrativo, para o painel marcar o que falta substituir.
export function onRequestGet() {
  return json(DEMO);
}
