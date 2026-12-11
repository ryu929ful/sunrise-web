import AboutPage from "@/components/about/AboutPage"
import { Suspense } from "react"

const page = () => {
  return (
    <Suspense>
      <AboutPage />
    </Suspense>
  )
}

export default page