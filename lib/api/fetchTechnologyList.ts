import { Technology } from "@/types/technology"

const fetchTechnologyList = async ():Promise<Technology[]> => {
    const response = await fetch(`${process.env.CMS_API_URL}/api/public/technologies`,{
        cache:"no-store"
    })
    if(!response.ok){
        throw new Error("テクノロジー一覧の取得に失敗しました")
    }
    const data = response.json()
    return data as Promise<Technology[]>

}

export default fetchTechnologyList