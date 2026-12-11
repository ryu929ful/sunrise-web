
import fetchTechnologyList from "@/lib/api/fetchTechnologyList";
import Image from "next/image";

const AboutPage = async () => {
  const technologies = await fetchTechnologyList();

  return (
    <>
      {/* About */}
      <section className="bg-[#FCFCFA] py-14 md:py-20 lg:py-28">
        <div className="mx-auto max-w-[1308px] px-6">
          {/* Section heading */}
          <div className="mb-10 md:mb-12">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              About
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#a0a0a0] md:mt-7">
              フロントエンド開発・CMS構築・Web制作に取り組んでいます。
            </p>
          </div>

          {/* About content */}
          <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Image */}
            <div className="relative h-[300px] overflow-hidden sm:h-[420px] lg:h-[610px]">
              <Image
                src="/images/about.png"
                alt="アバウトページイメージ"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-[25px] font-bold leading-relaxed tracking-tight sm:text-[30px] lg:text-[37px]">
                つくることを、学び続ける。
              </h3>

              <div className="mt-6 space-y-6 text-[15px] leading-[2] text-[#333] sm:mt-8 sm:text-[17px] lg:mt-12 lg:text-[19px]">
                <p>
                  フロントエンドエンジニアとして、Webサイト制作からCMSの開発・運用保守まで、幅広く携わってきました。
                </p>

                <p>
                  HTML・CSS・JavaScriptを用いたUI実装をはじめ、PHPによるCMSのカスタマイズや、APIと連携したコンテンツ管理機能の開発を経験しています。
                </p>

                <p>
                  現在はReact・Next.js・TypeScriptを中心に、個人開発にも取り組んでいます。
                </p>

                <p>
                  ヘッドレスCMSやWebアプリケーションの制作を通じて、設計から実装、データベース連携、デプロイまで一貫して学んでいます。
                </p>

                <p>
                  ユーザーにとって使いやすいUIと、開発者にとって保守しやすいコードを大切にしながら、新しい技術を学び続けています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Technologies */}
      <section className="bg-[#FCFCFA]">
        <div className="mx-auto max-w-[1308px] px-6">
          <div className="border-t border-[#DEE2E4] py-12 md:py-18">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              Skills & Technologies
            </h2>

            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-6">
              {technologies.map((item) => (
                <li
                  key={item.id}
                  className="flex min-h-[64px] items-center rounded-sm bg-[#F3F4F3] px-4 py-4 text-sm font-bold sm:text-base"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
