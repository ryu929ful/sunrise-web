import WorksDetail from "@/components/works/WorksDetail";
import { Suspense } from "react";
type Props = {
  params: Promise<{ slug: string }>;
};
const page = async ({ params }: Props) => {
  return (
    <Suspense>
        <WorksDetail params={params}/>
    </Suspense>
  )
}

export default page