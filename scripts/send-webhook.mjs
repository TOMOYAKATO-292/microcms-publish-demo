// microCMSのカスタム通知と同じ形のリクエストを、手元のサイトに送る。
// 使い方: node --env-file=.env scripts/send-webhook.mjs <mode> <コンテンツID> [送り先のURL]
// mode は tag / max / path のどれか
import crypto from "node:crypto";

const [mode = "tag", id, base = "http://localhost:3010"] = process.argv.slice(2);
if (!id) {
  console.error("コンテンツIDを指定してください");
  process.exit(1);
}

const secret = process.env.MICROCMS_WEBHOOK_SECRET;
if (!secret) {
  console.error("MICROCMS_WEBHOOK_SECRET が設定されていません");
  process.exit(1);
}

// 本文の形は公式ドキュメント（コンテンツのWebhookを設定）のカスタム通知の例に合わせる
const body = JSON.stringify({
  service: process.env.MICROCMS_SERVICE_DOMAIN,
  api: "news",
  id,
  type: "edit",
  contents: null,
});
const signature = crypto.createHmac("sha256", secret).update(body).digest("hex");

const res = await fetch(`${base}/api/revalidate?mode=${mode}`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-microcms-signature": signature },
  body,
});
console.log(new Date().toLocaleTimeString("ja-JP"), res.status, await res.text());
