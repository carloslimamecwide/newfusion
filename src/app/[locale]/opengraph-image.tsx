import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { siteName, getSiteUrl } from "@/lib/site";

export const alt = siteName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 60, background: "#faf9f7", color: "#0a0a0b" }}>
      <div style={{display:"flex", fontWeight:700,fontSize:62,letterSpacing:"-0.07em"}}>{siteName.toLowerCase() + "."}</div>
      <div style={{ display:"flex", flexDirection:"column", fontSize:108, letterSpacing:"-0.06em", lineHeight:0.99 }}>
        <div>{t("title.0")}</div>
        <div>{t("title.1") + " " + t("title.2") + "_"}</div>
      </div>
      <div style={{display:"flex",paddingTop:22,borderTop:"1px solid #aaa",fontSize:26}}>{new URL(getSiteUrl()).hostname}</div>
    </div>, size);
}
