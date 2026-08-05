import { NextResponse, type NextRequest } from "next/server";

/**
 * 後台與管理 API 的存取控制。
 *
 * 保護範圍：
 *   /admin/*             預約管理後台（含全部客戶個資）
 *   /api/appointments/*  管理用 API（改狀態、重設資料）
 *
 * 刻意不保護：
 *   /api/appointment/*   客戶端預約流程（查時段、建立預約、看確認信）
 *   注意單數 appointment 與複數 appointments 的差別。
 *
 * 未設定帳密時的行為：
 *   開發環境 → 放行（方便本機開發）
 *   正式環境 → 一律擋下（fail closed）
 *   絕不能改成「沒設定就放行」，那等於把客戶個資公開。
 */

const REALM = 'Basic realm="Admin", charset="UTF-8"';

/** 定長比較，避免以回應時間推測密碼 */
function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i += 1) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

function unauthorized() {
  return new NextResponse("需要登入。", {
    status: 401,
    headers: { "WWW-Authenticate": REALM, "Cache-Control": "no-store" }
  });
}

export function middleware(request: NextRequest) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;

  if (!user || !pass) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[middleware] 未設定 ADMIN_USER / ADMIN_PASSWORD，後台目前沒有保護。" +
          "正式部署前務必設定，否則後台會被擋下。"
      );
      return NextResponse.next();
    }
    // 正式環境未設定帳密：擋下，不外洩任何資料
    return new NextResponse(
      "後台尚未設定存取帳密。請在部署環境變數加入 ADMIN_USER 與 ADMIN_PASSWORD。",
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const header = request.headers.get("authorization");
  if (!header || !header.toLowerCase().startsWith("basic ")) return unauthorized();

  let decoded = "";
  try {
    decoded = atob(header.slice(6).trim());
  } catch {
    return unauthorized();
  }

  const sep = decoded.indexOf(":");
  if (sep === -1) return unauthorized();

  const gotUser = decoded.slice(0, sep);
  const gotPass = decoded.slice(sep + 1);

  // 兩個都比對，不因帳號錯誤就提早返回
  const okUser = safeEqual(gotUser, user);
  const okPass = safeEqual(gotPass, pass);
  if (!okUser || !okPass) return unauthorized();

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/appointments/:path*"]
};
