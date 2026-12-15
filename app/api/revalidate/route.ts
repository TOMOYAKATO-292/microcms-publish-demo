import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";

// microCMSのカスタム通知を受け取り、お知らせを表示しているページを作り直す
export async function POST(request: Request) {
  const secret = process.env.MICROCMS_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "secret is not set" }, { status: 500 });
  }

  // 署名は受け取った本文そのものから計算するので、JSONに直す前の文字列で確かめる
  const body = await request.text();
  const signature = request.headers.get("x-microcms-signature") ?? "";
  const expected = crypto.createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return Response.json({ error: "invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(body) as { api?: string; id?: string | null };
  if (payload.api !== "news") {
    return Response.json({ revalidated: false });
  }

  // 比べるための切り替え。URLの ?mode= で指定する
  // tag    : 「news」の札が付いたものをすぐ捨てる（トップ・一覧・詳細すべて）
  // max    : 「news」の札を古い扱いにする。次の1回は古い内容を返し、裏で作り直す
  // path   : 変わったお知らせの詳細ページだけ作り直す
  const mode = new URL(request.url).searchParams.get("mode") ?? "tag";
  if (mode === "path" && payload.id) {
    revalidatePath(`/news/${payload.id}`);
  } else if (mode === "max") {
    revalidateTag("news", "max");
  } else {
    revalidateTag("news", { expire: 0 });
  }

  return Response.json({ revalidated: true, mode, id: payload.id ?? null });
}
