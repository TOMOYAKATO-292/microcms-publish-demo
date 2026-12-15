import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTime, getNews, getNewsList } from "@/lib/microcms";

export async function generateStaticParams() {
  const contents = await getNewsList(100);
  return contents.map((news) => ({ id: news.id }));
}

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const news = await getNews(id).catch(() => null);
  if (!news) notFound();

  return (
    <main>
      <h1>お知らせ</h1>
      <p className="notice">{news.title}</p>
      {news.revisedAt && <p>更新日時: {formatTime(news.revisedAt)}</p>}
      <p>
        <Link href="/news">お知らせ一覧へ</Link>
      </p>
      <p className="built">このページを作った時刻: {formatTime(new Date())}</p>
    </main>
  );
}
