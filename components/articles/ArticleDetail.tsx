import fetchArticleDetail from "@/lib/api/fetchArticleDetail"
import Link from "next/link"
import { notFound } from "next/navigation"
import LexicalRenderer from "../editor/LexicalRenderer"
import Image from "next/image"

type Props = {
    params:Promise<{slug:string}>
}
const ArticleDetail = async ({params}:Props) => {
    const {slug} = await params
    const [article] = await Promise.all([fetchArticleDetail(slug)])
    if(!article) return
    const date = new Date(article.createdAt).toLocaleDateString("ja-JP",{
        year:"numeric",
        month:"2-digit",
        day:"2-digit"
    })
    if(!article){
        notFound()
    }
  return (
        <article className="mx-auto w-full max-w-[1260px] px-6 py-16 md:py-24">
      <nav
        aria-label="パンくずリスト"
        className="mb-12 text-sm text-[#677078]"
      >
        <Link href="/articles" className="hover:underline">
          Articles
        </Link>
        <span className="mx-3">/</span>
        <span>{article.title}</span>
      </nav>

      <header className="mb-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {article.categories.map((category) => (
            <span
              key={category.id}
              className="rounded-full bg-[#F3F4F3] px-4 py-2 text-xs"
            >
              {category.name}
            </span>
          ))}
        </div>

        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          {article.title}
        </h1>

        <p style={{
          whiteSpace:"pre-line"
        }} className="whitespace-pre-line mt-8 text-base leading-8 text-[#677078] md:text-xl">
          {article.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#677078]">
          <time dateTime={article.publishedAt ?? article.createdAt}>
            {date}
          </time>

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {article.tags.map((tag) => (
                <span key={tag.id}>#{tag.name}</span>
              ))}
            </div>
          )}
        </div>
      </header>

      {article.thumbnail && (
        <div className="relative mb-16 aspect-[16/9] overflow-hidden bg-[#E8EBED]">
          <Image
            src={article.thumbnail.url}
            alt={article.title}
            fill
            sizes="(min-width: 1280px) 1260px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-[860px]">
        {article.content ? (
          <LexicalRenderer content={article.content} />
        ) : (
          <p className="text-[#677078]">
            本文はありません。
          </p>
        )}
      </div>

      <div className="mx-auto mt-20 max-w-[860px] border-t border-[#DEE2E4] pt-10">
        <Link
          href="/articles"
          className="text-sm font-medium transition-opacity hover:opacity-60"
        >
          ← 記事一覧に戻る
        </Link>
      </div>
    </article>
  )
}

export default ArticleDetail