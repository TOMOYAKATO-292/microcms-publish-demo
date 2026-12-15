import Link from "next/link";
import { formatTime, getNewsList } from "@/lib/microcms";

export default async function NewsList() {
  const contents = await getNewsList();

  return (
    <main>
      <h1>お知らせ一覧</h1>
      <ul>
        {contents.map((news) => (
          <li key={news.id}>
            <Link href={`/news/${news.id}`}>{news.title}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/">トップへ</Link>
      </p>
      <p className="built">このページを作った時刻: {formatTime(new Date())}</p>
    </main>
  );
}
