import Link from "next/link";
import { formatTime, getNewsList } from "@/lib/microcms";

export default async function NewsList() {
  const { contents, fetchedAt } = await getNewsList();

  return (
    <main>
      <h1>お知らせ一覧</h1>
      {contents.length === 0 ? (
        <p>お知らせはありません</p>
      ) : (
        <ul>
          {contents.map((news) => (
            <li key={news.id}>
              <Link href={`/news/${news.id}`}>{news.title}</Link>
            </li>
          ))}
        </ul>
      )}
      <p>
        <Link href="/">トップへ</Link>
      </p>
      <p className="built">microCMSから取得した時刻: {formatTime(fetchedAt)}</p>
    </main>
  );
}
