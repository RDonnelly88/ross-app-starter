import { ImageResponse } from "next/og";

import { ABOUT, COLOURS, NAME } from "@/lib/site";

export const alt = `${NAME}: ${ABOUT}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card a shared link shows. */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        background: COLOURS.accent,
        color: COLOURS.onAccent,
      }}
    >
      <div style={{ fontSize: 130, lineHeight: 1, letterSpacing: -4 }}>{NAME}</div>
      <div style={{ fontSize: 46, marginTop: 28 }}>{ABOUT}</div>
    </div>,
    size,
  );
}
