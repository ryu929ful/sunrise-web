import { Work } from "@/types/works";

export type WorkDetail = Work & {
  content: string;
  updatedAt: string;
};
const fetchWorkDetail = async (slug:string):Promise<WorkDetail> => {
    const response = await fetch(`${process.env.CMS_API_URL}/api/public/works/${slug}`)
    if(!response.ok){
        throw new Error("制作実績の取得に失敗しました")
    }
    const data = await response.json()
  return data as Promise<WorkDetail>
}

export default fetchWorkDetail