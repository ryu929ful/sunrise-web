import { Work } from "@/types/works"

const fetchWorksList = async ():Promise<Work[]> => {
    const response = await fetch(`${process.env.CMS_API_URL}/api/public/works`,{
        cache:"no-store"
    })
    if(!response.ok){
        throw new Error("制作一覧が取得できません")
    }
    const data = await response.json()
    return data as Promise<Work[]>
}

export default fetchWorksList