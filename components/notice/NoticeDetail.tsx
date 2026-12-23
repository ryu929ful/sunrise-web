import Link from "next/link";
 import styles from "../../app/scss/NoticeDetail.module.scss";
import fetchNoticeList from "@/lib/api/fetchNoticeList";
import { Notice } from "@/types/notice";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function NoticeDetail({ params }: Props) {
  const { slug } = await params;
const noticeList:Notice[] = await fetchNoticeList()
  const notice = noticeList.find((item) => {
    return item.slug === slug
  })

  if (
    !notice ||
    notice.status !== "published" ||
    !notice.publishedAt
  ) {
    notFound();
  }

  const formattedDate = new Date(
    notice.publishedAt
  )
    .toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    .replaceAll("/", ".");

  return (
    <article className={styles.detail}>
      <div className={styles.detailInner}>
        <nav aria-label="パンくずリスト">
          <div className={styles.breadcrumb}>
            <Link href="/">ホーム</Link>
            <span>/</span>
            <Link href="/notice">お知らせ</Link>
            <span>/</span>
            <span>{notice.title}</span>
          </div>
        </nav>

        <Link href="/notice" className={styles.backLink}>
          ← お知らせ一覧に戻る
        </Link>

        <header className={styles.detailHeader}>
          <div className={styles.detailMeta}>
            <time dateTime={notice.publishedAt}>
              {formattedDate}
            </time>

            <div className={styles.detailCategories}>
              {notice.categories.map((category) => (
                <span
                  key={category.id}
                  className={styles.detailCategory}
                >
                  {category.name}
                </span>
              ))}
            </div>
          </div>

          <h2 className={styles.detailTitle}>
            {notice.title}
          </h2>
        </header>

        <div className={styles.detailContent}>
          {notice.sections.map((section, index) => (
            <section
              key={index}
              className={styles.detailSection}
            >
              <h3 className={styles.detailHeading}>
                {section.heading}
              </h3>

              <p className={styles.detailBody}>
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <Link href="/notice" className={styles.detailButton}>
          ← お知らせ一覧へ
        </Link>
      </div>
    </article>
  );
}