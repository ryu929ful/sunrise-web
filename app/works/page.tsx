import WorkCard from "@/components/works/WorksCard"
import fetchWorksList from "@/lib/api/fetchWorksList"
import { Suspense } from "react"

const WorksList = async () => {
    const works = await fetchWorksList()
    return(
        <>
              {works.length === 0 ? (
        <p className="py-16 text-gray-500">
          現在、公開中の制作実績はありません。
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      )}
        </>
    )
}
export default function WorksPage() {
  return (
    <section className="mx-auto max-w-[1260px] px-6 py-20 md:py-28">
      <div className="mb-16">
        <p className="mb-6 text-xs font-medium tracking-[0.15em] text-[#677078]">
          SELECTED PROJECTS
        </p>

        <h1 className="text-5xl font-medium tracking-tight md:text-6xl">
          Works
        </h1>

        <p className="mt-8 text-base leading-8 text-[#677078] md:text-lg">
          WebアプリケーションやCMSなど、制作したプロジェクトを紹介します。
        </p>
      </div>

      <Suspense
        fallback={
          <p className="py-16 text-gray-500">
            制作実績を読み込み中...
          </p>
        }
      >
        <WorksList />
      </Suspense>
    </section>
  );
}