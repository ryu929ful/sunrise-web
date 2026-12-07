
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="bg-[#FCFCFA]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:min-h-[610px] lg:grid-cols-2">
        {/* テキスト */}
        <div className="flex flex-col justify-center px-6 py-20 md:px-12 lg:px-[90px] lg:py-20">
          <p className="mb-10 text-xs font-medium tracking-[0.14em] md:text-sm">
            NOTE & BLOG
          </p>

          <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.45] font-bold tracking-tight">
            Webをつくる、
            <br />
            学ぶ、記録する。
          </h1>

          <p className="mt-9 text-[15px] leading-8 md:text-lg">
            フロントエンド開発・CMS構築・Web制作の
            <br className="hidden sm:block" />
            実践と学びをまとめたサイトです。
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Link
              href="/works"
              className="inline-flex min-h-14 items-center justify-center bg-[#16191D] px-7 text-sm font-medium text-white transition-colors hover:bg-[#42474D]"
            >
              制作実績を見る
              <span className="ml-5" aria-hidden="true">→</span>
            </Link>

            <Link
              href="/articles"
              className="border-b border-[#16191D] py-2 text-sm font-medium transition-opacity hover:opacity-60"
            >
              記事を読む →
            </Link>
          </div>
        </div>

        {/* メインビジュアル */}
        <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[610px]">
          <Image
            src="/images/hero.png"
            alt="青空と白い建築物"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
