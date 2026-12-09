import Image from 'next/image'

const AboutPage = () => {
  return (
    <>
        <section className="bg-[#FCFCFA] py-20 md:py-28">
    <div className="mx-auto max-w-[1260px] px-6">
        <div className="mb-12 flex items-end justify-between gap-6">
            <div className="">
                <h2 className="text-4xl font-medium tracking-tight">
                    About
                </h2>
                <p style={{
                    fontSize:"small",
                    color:"#a0a0a0",
                    marginTop:"30px"
                }}>
                    フロントエンド開発・CMS構築・Web制作に取り組んでいます。
                </p>
            </div>
        </div>
        <div className="flex" style={{gap:"5.2vw"}}>
            <div style={{flex:1}} className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[610px]">
            <Image
                src="/images/hero.png"
                alt="青空と白い建築物"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
            />
            </div>
            <div style={{flex:1}} className="">
                <p style={{
                    fontWeight:"bold",
                    fontSize:"37px"
                }}>つくることを、学び続ける。</p>
                <p style={{
                    marginTop:"57px",
                    fontSize:"19px"
                }}>
                    フロントエンドエンジニアとして、Webサイト制作や
                    アプリケーション開発、ヘッドレスCMSの構築に取り組んでいます。<br />
                    <br />
                    わかりやすいUIと、長く運用できる設計を大切にしています。
                </p>
            </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default AboutPage