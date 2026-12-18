import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "microcms-js-sdk";

export type News = {
  id: string;
  title: string;
  publishedAt?: string;
  revisedAt?: string;
};

if (!process.env.MICROCMS_SERVICE_DOMAIN || !process.env.MICROCMS_API_KEY) {
  throw new Error("MICROCMS_SERVICE_DOMAIN と MICROCMS_API_KEY を環境変数に設定してください");
}

const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: process.env.MICROCMS_API_KEY,
});

// 取得結果を保存し、「news」の札を付ける。札を指定すると、保存した結果をまとめて作り直せる。
// 保存期間は最長（max）にしておき、公開の通知が来たときだけ作り直す。
// fetchedAt は「microCMSから取ってきた時刻」。画面に出して、いつ作り直されたかを見えるようにする。
export async function getNewsList(limit = 10) {
  "use cache";
  cacheTag("news");
  cacheLife("max");
  const { contents } = await client.getList<News>({
    endpoint: "news",
    queries: { limit, orders: "-publishedAt" },
  });
  return { contents, fetchedAt: new Date().toISOString() };
}

export async function getNews(id: string) {
  "use cache";
  cacheTag("news", `news-${id}`);
  cacheLife("max");
  const news = await client
    .getListDetail<News>({ endpoint: "news", contentId: id })
    .catch(() => null);
  return { news, fetchedAt: new Date().toISOString() };
}

export function formatTime(date: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date(date));
}
