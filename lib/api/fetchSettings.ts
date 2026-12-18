import { cacheLife } from "next/cache";

const fetchSettings = async () => {
    "use cache";
cacheLife("minutes");
    try{
        const response = await fetch(`${process.env.CMS_API_URL}/api/public/settings`)
        if(!response){
            throw new Error("サイト設定情報の取得に失敗しました")
        }
        const data = response.json()
        return data
    } catch (err) {
        console.error("サイト情報の取得に失敗しました",err)
    }

}

export default fetchSettings