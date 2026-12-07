import fetchTechnologyList from '@/lib/api/fetchTechnologyList';
import fetchWorkDetail from '@/lib/api/fetchWorkDetail';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LexicalRenderer from '../editor/LexicalRenderer';
type Props = {
    params:Promise<{slug:string}>
}
const WorksDetail = async ({params}:Props) => {
        const {slug} = await params;

    const [work,technologies] = await Promise.all([fetchWorkDetail(slug),fetchTechnologyList()])


    if(!work){
        notFound()
    }
  return (
            <article className="mx-auto max-w-[1260px] px-6 py-16 md:py-24">
      <nav className="mb-12 text-sm text-[#677078]">
        <Link href="/works" className="hover:underline">
          Works
        </Link>
        <span className="mx-3">/</span>
        <span>{work.title}</span>
      </nav>

      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          {work.title}
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#677078]">
          {work.description}
        </p>
      </header>

      <div className="relative mb-20 aspect-[16/9] overflow-hidden bg-[#E8EBED]">
        {work.thumbnail ? (
          <Image
            src={work.thumbnail.url}
            alt={work.title}
            fill
            sizes="(min-width: 1280px) 1260px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="grid gap-16 md:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mb-6 text-3xl font-medium">
            Overview
          </h2>

          <p className="whitespace-pre-line leading-8">
            {work.description}
          </p>
        </div>

        <aside>
          <h2 className="mb-6 text-xl font-medium">
            Technologies
          </h2>

          <div className="flex flex-wrap gap-2">
            {work.technologyIds.map((id) => (
            <span
                key={id}
                className="bg-[#F3F4F3] px-4 py-2 text-sm"
            >
                {
                    technologies.find((item) => {
                        return item.id === id
                    })?.name
                }
            </span>
            ))}
        </div>
        </aside>
    </div>

    <div className="mt-16 flex flex-wrap gap-8 border-t border-gray-200 pt-8">
        {work.githubUrl && (
        <a
            href={work.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:opacity-60"
        >
            GitHub ↗
        </a>
        )}

        {work.demoUrl && (
        <a
            href={work.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:opacity-60"
        >
            Live Demo ↗
        </a>
        )}
        {work.content && (
            <section className="">
                <LexicalRenderer content={work.content} />
            </section>
            )}
    </div>
    </article>
)
}

export default WorksDetail