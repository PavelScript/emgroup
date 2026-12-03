import type { Metadata } from "next";
import { businessData } from "@/app/seo";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ЕМ ГРУПП — промышленная автоматизация и метрология в Тюмени",
    template: "%s | ЕМ ГРУПП",
  },
  description: "Поставка ПЛК и датчиков, проектирование и сборка шкафов автоматики, поверка и калибровка средств измерений. ЕМ ГРУПП, Тюмень.",
  icons: { icon: { url: "/emgroup-icon.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <a className="skip-link" href="#main">К содержанию</a>
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
