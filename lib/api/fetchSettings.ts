
const fetchSettings = async () => {
    try{
        const response = await fetch(`${process.env.CMS_API_URL}/api/public/technologies`)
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