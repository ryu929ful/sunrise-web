import fetchArticleList from '@/lib/api/fetchArticleList'
import ArticleCard from './ArticleCard'
import { Article } from '@/types/articles'

const ArticleList = async () => {
        const articles = await fetchArticleList()

        const sortedArticles = [...articles].sort((a,b) => {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        })

        if(sortedArticles.length === 0){
            return(
                <div className="py-16 text-[#677078]">
                    現在、公開中の記事はありません
                </div>
            )
        }
  return (
    <div className="">
        {
            sortedArticles.map((item:Article) => {
                return(
                    <ArticleCard key={item.id} article={item} />
                )
            })
        }
    </div>
  )
}

export default ArticleList