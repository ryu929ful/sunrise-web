import ArticleDetail from "@/components/articles/ArticleDetail"
import { Suspense } from "react"

type Props = {
    params:Promise<{slug:string}>
}

const page = async ({params}:Props) => {
  return (
    <Suspense>
        <ArticleDetail params={params} />
    </Suspense>
  )
}

export default page