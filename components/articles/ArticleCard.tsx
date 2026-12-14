import { Article } from '@/types/articles'
import Link from 'next/link'

type Props = {
    article:Article
}
const ArticleCard = ({article}:Props) => {

    const date = new Date(article.createdAt)
    .toLocaleDateString("ja-JP",{
        year:"numeric",
        month:"2-digit",
        day:"2-digit"
    })
  return (
    <Link
    href={`/articles/${article.slug}`}
    className='group block border-b border-[#DEE2E4] py-8'
    >
        <div className="grid gap-4 md:grid-cols-[130px_120px_1fr_24px] md:items-start md:gap-6">
        <time className="text-sm text-[#677078]">
        {date}
        </time>

        <div className="flex flex-wrap gap-2">
        {article.categories.map((category) => (
            <span
            key={category.id}
            className="bg-[#F3F4F3] px-3 py-1 text-xs"
            >
            {category.name}
            </span>
        ))}
        </div>

        <div>
        <h2 className="text-xl font-semibold transition-opacity group-hover:opacity-60">
            {article.title}
        </h2>

        <p className="whitespace-pre-line mt-2 text-sm leading-7 text-[#677078]">
            {article.description}
        </p>
        </div>

        <span
        aria-hidden="true"
        className="hidden text-xl md:block"
        >
        →
        </span>
    </div>
    </Link>
)
}

export default ArticleCard