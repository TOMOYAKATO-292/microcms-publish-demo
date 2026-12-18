import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTime, getNews, getNewsList } from "@/lib/microcms";

// お知らせが1件もないとビルドが止まるため、そのときは仮のIDを1つ返して「見つかりません」にする
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const { contents } = await getNewsList(100);
  if (contents.length === 0) return [{ id: PLACEHOLDER }];
  return contents.map((news) => ({ id: news.id }));
}

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === PLACEHOLDER) notFound();

  const { news, fetchedAt } = await getNews(id);
  if (!news) notFound();

  return (
    <main>
      <h1>お知らせ</h1>
      <p className="notice">{news.title}</p>
      {news.revisedAt && <p>microCMSでの更新日時: {formatTime(news.revisedAt)}</p>}
      <p>
        <Link href="/news">お知らせ一覧へ</Link>
      </p>
      <p className="built">microCMSから取得した時刻: {formatTime(fetchedAt)}</p>
    </main>
  );
}
