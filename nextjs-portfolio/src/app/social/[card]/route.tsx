import { ImageResponse } from "next/og";
import { socialImages } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(socialImages).map(card => ({ card }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  if (!Object.hasOwn(socialImages, card)) return new Response(null, { status: 404 });
  const { title, subtitle } = socialImages[card as keyof typeof socialImages];
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 48, background: "#060906", color: "#eafff1", fontFamily: "monospace" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, border: "2px solid #286b3c", padding: 56, background: "#0b140d" }}>
        <div style={{ display: "flex", color: "#39ff7a", fontSize: 25 }}>shivam@portfolio: ~/dev</div>
        <div style={{ display: "flex", marginTop: 52, fontSize: title.length > 20 ? 50 : 76, fontWeight: 700 }}>{title}</div>
        <div style={{ display: "flex", marginTop: 16, color: "#39ff7a", fontSize: 31 }}>{"> "}{subtitle}</div>
        <div style={{ display: "flex", marginTop: 47, color: "#a2baaa", fontSize: 22 }}>www.justshivamm.in</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
