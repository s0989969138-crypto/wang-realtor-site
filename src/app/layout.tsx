import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// 注意：這裡不能設全站 noindex。首頁是對外形象網站，需要被搜尋引擎收錄；
// 不希望被收錄的頁面（後台）各自在該頁 metadata 設定 robots。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "王靚瑜 靚瑜學姊｜高雄房仲・永慶不動產",
    template: "%s｜王靚瑜．靚瑜學姊"
  },
  description: "高雄房仲王靚瑜（靚瑜學姊），永慶不動產 高雄高鐵美家加盟店店長、房地產財務顧問。專營高鐵特區、巨蛋商圈、農十六、美術館、亞灣。",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%23F9BE00'/><text y='72' x='50' font-size='62' text-anchor='middle' font-family='sans-serif' font-weight='bold' fill='%235A5752'>王</text></svg>"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
