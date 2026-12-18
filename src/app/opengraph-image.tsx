import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ORTO_PATH } from "@/lib/orto";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** O símbolo Orto, em Primeiro Sol, sobre fundo Madrugada. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171717",
        }}
      >
        <svg width="288" height="288" viewBox="0 0 96 96">
          <path fill="#F25623" d={ORTO_PATH} />
        </svg>
      </div>
    ),
    size,
  );
}
