import type { Metadata } from "next";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DDU MEDIA | 中小企业数字营销资产运营",
    template: "%s | DDU MEDIA"
  },
  description:
    "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散推广转化为持续获客。",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddumedia.com"),
  icons: {
    icon: "/ddu-logo.png",
    apple: "/ddu-logo.png"
  },
  openGraph: {
    title: "DDU MEDIA",
    description:
      "让客户更容易找到你、信任你、联系你。DDU MEDIA 统一管理中小企业线上营销资产。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/ddu-logo.png",
        width: 1200,
        height: 630,
        alt: "DDU MEDIA"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "DDU MEDIA",
    description: "中小企业数字营销资产运营",
    images: ["/ddu-logo.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hans">
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
