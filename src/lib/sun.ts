/**
 * O sol na Ponta do Seixas (7°09'S 34°47'W), o ponto mais a leste das Américas.
 * Só roda no navegador: no HTML do servidor, relógio e nascer mostram `--:--`.
 */

export const PONTA_DO_SEIXAS = { lat: -7.15, lng: -34.7833 } as const;

export const TIME_ZONE = "America/Fortaleza";

/** America/Fortaleza é UTC−3 o ano todo (sem horário de verão). */
const FORTALEZA_OFFSET_MIN = -180;

export const EMPTY_TIME = "--:--";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Horário do nascer do sol em `America/Fortaleza`, no formato HH:MM.
 * Fórmula da NOAA (General Solar Position Calculations), com zênite de 90,833°.
 */
export function sunriseAt(date: Date, { lat, lng } = PONTA_DO_SEIXAS): string {
  const rad = Math.PI / 180;
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), 0, 0)) /
      864e5,
  );
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1);

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(g) -
      0.032077 * Math.sin(g) -
      0.014615 * Math.cos(2 * g) -
      0.040849 * Math.sin(2 * g));

  const decl =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g);

  const hourAngle =
    Math.acos(
      Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) -
        Math.tan(lat * rad) * Math.tan(decl),
    ) / rad;

  const utcMinutes = 720 - 4 * (lng + hourAngle) - eqTime;
  const local = (Math.round(utcMinutes + FORTALEZA_OFFSET_MIN) + 1440) % 1440;
  return `${pad(Math.floor(local / 60))}:${pad(local % 60)}`;
}

/** Hora atual em João Pessoa (America/Fortaleza), no formato HH:MM. */
export function timeAt(date: Date): string {
  try {
    return date.toLocaleTimeString("pt-BR", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return EMPTY_TIME;
  }
}
