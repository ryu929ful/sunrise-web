
const fetchNoticeList = async () => {
    try{
        const response = await fetch(`${process.env.CMS_API_URL}/api/public/notices`,
            {cache:"no-store"}
        )
        if(!response.ok){
            throw new Error("お知らせ情報の取得に失敗しました")
        }
        const data = await response.json()
        return data
    } catch(err){
        console.error("お知らせ情報の取得に失敗しました",err)
    }
}

export default fetchNoticeList