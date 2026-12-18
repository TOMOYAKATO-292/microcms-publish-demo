import Link from "next/link";
import { formatTime, getNewsList } from "@/lib/microcms";

export default async function Home() {
  const { contents, fetchedAt } = await getNewsList(1);
  const latest = contents[0];

  return (
    <main>
      <h1>小さなお店のサイト</h1>
      <section className="notice">
        <h2>最新のお知らせ</h2>
        {latest ? (
          <p>
            <Link href={`/news/${latest.id}`}>{latest.title}</Link>
          </p>
        ) : (
          <p>お知らせはありません</p>
        )}
      </section>
      <p>
        <Link href="/news">お知らせ一覧</Link>
      </p>
      <p className="built">microCMSから取得した時刻: {formatTime(fetchedAt)}</p>
    </main>
  );
}
