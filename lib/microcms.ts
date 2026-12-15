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

export const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: process.env.MICROCMS_API_KEY,
});

// 取得結果を保存し、「news」の札を付ける。札を指定して作り直せるようにするため
export const newsCache: RequestInit = {
  cache: "force-cache",
  next: { tags: ["news"] },
};

export async function getNewsList(limit = 10) {
  const { contents } = await client.getList<News>({
    endpoint: "news",
    queries: { limit, orders: "-publishedAt" },
    customRequestInit: newsCache,
  });
  return contents;
}

export async function getNews(id: string) {
  return client.getListDetail<News>({
    endpoint: "news",
    contentId: id,
    customRequestInit: newsCache,
  });
}

export function formatTime(date: Date | string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date(date));
}
