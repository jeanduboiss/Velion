import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const locale = req.cookies.get("NEXT_LOCALE")?.value || "es"
  return NextResponse.redirect(
    new URL(`/${locale}/dashboard/invoices`, req.url)
  )
}
