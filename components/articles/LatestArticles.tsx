
import Link from "next/link";
import fetchArticleList from "@/lib/api/fetchArticleList";
import ArticleCard from "./ArticleCard";

const LatestArticles = async () => {
const articles = await fetchArticleList();

  // 公開日時が新しい順に並べて3件取得
const latestArticles = [...articles]
    .sort(
    (a, b) =>
        new Date(b.publishedAt ?? b.createdAt).getTime() -
        new Date(a.publishedAt ?? a.createdAt).getTime()
    )
    .slice(0, 3);

  return (
    <section className="bg-[#FCFCFA] py-20 md:py-28" style={{paddingBottom:0}}>
    <div className="mx-auto max-w-[1260px] px-6">
        {/* 見出し */}
        <div className="mb-12 flex items-end justify-between gap-6">
        <h2 className="text-4xl font-medium tracking-tight">
            Articles
        </h2>

        <Link
            href="/articles"
            className="hidden text-sm font-medium hover:opacity-60 md:block"
          >
            すべての記事 →
          </Link>
        </div>

        {/* 記事一覧 */}
        {latestArticles.length === 0 ? (
          <p className="py-10 text-sm text-[#677078]">
            現在、公開中の記事はありません。
          </p>
        ) : (
          <div>
            {latestArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
              />
            ))}
          </div>
        )}

        {/* SP用リンク */}
        <Link
          href="/articles"
          className="mt-10 inline-block text-sm font-medium md:hidden"
        >
          すべての記事 →
        </Link>
      </div>
    </section>
  );
};

export default LatestArticles;
