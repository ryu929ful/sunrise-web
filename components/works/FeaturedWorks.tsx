import fetchWorksList from "@/lib/api/fetchWorksList"
import Link from "next/link"
import WorkCard from "./WorksCard"

const FeaturedWorks = async () => {
    const works = await fetchWorksList()
    const featuredWorks = [...works].sort((a,b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }).slice(0,3)
  return (
        <section className="bg-[#FCFCFA] py-20 md:pt-28 pb-0">
      <div className="mx-auto max-w-[1260px] px-6">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="text-4xl font-medium tracking-tight">
            Works
          </h2>

          <Link
            href="/works"
            className="hidden text-sm font-medium hover:opacity-60 md:block"
          >
            すべての制作実績 →
          </Link>
        </div>

        {featuredWorks.length === 0 ? (
          <p className="text-sm text-gray-500">
            現在、公開中の制作実績はありません。
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {featuredWorks.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        )}

        <Link
          href="/works"
          className="mt-10 inline-block text-sm font-medium md:hidden"
        >
          すべての制作実績 →
        </Link>
      </div>
    </section>
  )
}

export default FeaturedWorks