// トップ・一覧・詳細の3ページと、microCMSのAPIを同じ時刻に見て、表示されているお知らせを並べる。
// 使い方: node --env-file=.env scripts/check-pages.mjs <コンテンツID> [送り先のURL]
const [id, base = "http://localhost:3010"] = process.argv.slice(2);
if (!id) {
  console.error("コンテンツIDを指定してください");
  process.exit(1);
}

const strip = (html) =>
  html.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function pick(html) {
  const notice = html.match(/class="notice"[^>]*>(.*?)<\/(section|p)>/s);
  const list = [...html.matchAll(/<li>(.*?)<\/li>/gs)].map((m) => strip(m[1]));
  const time = html.match(/microCMSから取得した時刻: (?:<!-- -->)?([^<]+)/);
  let text = notice ? strip(notice[1]).replace(/^最新のお知らせ\s*/, "") : list.join(" / ");
  if (!text) text = "（お知らせなし）";
  return { text, fetchedAt: time ? time[1].trim() : "-" };
}

const now = new Date().toLocaleTimeString("ja-JP");
const api = await fetch(
  `https://${process.env.MICROCMS_SERVICE_DOMAIN}.microcms.io/api/v1/news/${id}?fields=title`,
  { headers: { "X-MICROCMS-API-KEY": process.env.MICROCMS_API_KEY } },
).then((r) => r.json());

const rows = [["microCMSのAPI", api.title ?? "（取得できず）", "-"]];
for (const [label, path] of [["トップ", "/"], ["一覧", "/news"], ["詳細", `/news/${id}`]]) {
  const res = await fetch(base + path, { cache: "no-store" });
  const { text, fetchedAt } = pick(await res.text());
  rows.push([label, text, fetchedAt]);
}

console.log(`--- ${now}`);
for (const [label, text, fetchedAt] of rows) {
  console.log(`${label.padEnd(10, "　")} ${text}  （取得: ${fetchedAt}）`);
}
