import { Article } from "@/types/articles"

const fetchArticleList = async ():Promise<Article[]> => {
  const response = await fetch(`${process.env.CMS_API_URL}/api/public/articles`,
    {cache:"no-store"}
  )
  if(!response.ok){
    throw new Error("記事情報の取得に失敗しました")
  }
  const data = await response.json()
  return data as Promise<Article[]>

}

export default fetchArticleList