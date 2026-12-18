import { ImageResponse } from "next/og";
import { ORTO_PATH } from "@/lib/orto";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Ícone de aplicativo (ortus-icone-app.svg): fundo Primeiro Sol e símbolo em
 * Madrugada com 50% do lado. O iOS arredonda os cantos sozinho.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F25623",
        }}
      >
        <svg width="90" height="90" viewBox="0 0 96 96">
          <path fill="#171717" d={ORTO_PATH} />
        </svg>
      </div>
    ),
    size,
  );
}
