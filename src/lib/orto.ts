/**
 * Geometria do símbolo Orto, na grade oficial de 96 × 96.
 * Núcleo: quarto de círculo de raio 40 no canto inferior esquerdo.
 * Raios: 4 feixes do raio 48 até a borda, em divisões de 22,5°, com vão de 8.
 * Copiado de `orto-simbolo.svg`, sem redesenho.
 */

export const ORTO_CORE = "M0 96 L0 56 A40 40 0 0 1 40 96 Z";

/** Do raio mais baixo (quase horizontal) ao mais alto (quase vertical). */
export const ORTO_RAYS = [
  "M48 96 L96 96 L96 60.5651 L45.7227 81.3906 A48 48 0 0 1 48 96 Z",
  "M42.6612 73.9996 L96 51.9059 L96 5.6569 L36.6515 65.0054 A48 48 0 0 1 42.6612 73.9996 Z",
  "M22.0004 53.3388 L44.0941 0 L90.3431 0 L30.9946 59.3485 A48 48 0 0 0 22.0004 53.3388 Z",
  "M0 48 L0 0 L35.4349 0 L14.6094 50.2773 A48 48 0 0 0 0 48 Z",
] as const;

/** Núcleo + raios, na ordem do nascer: o símbolo se monta de baixo para cima. */
export const ORTO_PARTS = [ORTO_CORE, ...ORTO_RAYS] as const;

export const ORTO_PATH = ORTO_PARTS.join(" ");

/**
 * Quatro Ortos, núcleo com núcleo, formam um sol inteiro (viewBox 0 0 200 200).
 * Espelhamentos, nunca rotação: o símbolo não gira.
 */
export const SUN_QUADRANTS = [
  "matrix(1,0,0,1,104,0)",
  "matrix(-1,0,0,1,96,0)",
  "matrix(1,0,0,-1,104,200)",
  "matrix(-1,0,0,-1,96,200)",
] as const;
