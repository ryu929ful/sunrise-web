
import ArticleList from "@/components/articles/ArticleList"
import { Suspense } from "react"

const page = async () => {

  return (
    <Suspense>
        <ArticleList />
    </Suspense>
  )
}

export default page