
import ArticleList from "@/components/articles/ArticleList"
import { Suspense } from "react"

const page = async () => {

  return (
        <section className="w-full px-6 py-20 md:py-28">
            <div className="mx-auto max-w-[1260px]">
      <div className="mb-14">
        <p className="mb-6 text-xs font-medium tracking-[0.15em] text-[#677078]">
          WRITING & NOTES
        </p>

        <h1 className="text-5xl font-medium tracking-tight md:text-6xl">
          Articles
        </h1>

        <p className="mt-8 text-base leading-8 text-[#677078] md:text-lg">
          開発で学んだことや、設計・実装についての記録です。
        </p>
      </div>

      <Suspense
        fallback={
          <p className="py-16 text-[#677078]">
            記事を読み込み中...
          </p>
        }
      >
        <ArticleList />
      </Suspense>
            </div>
    </section>
  )
}

export default page