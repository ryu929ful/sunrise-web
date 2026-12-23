import fetchNoticeList from '@/lib/api/fetchNoticeList'
import Link from "next/link";
import styles from "../../app/scss/Notice.module.scss";

    type Notice = {
    id: string;
    title: string;
    slug: string;
    status: "draft" | "published";
    publishedAt: string | null;
    categories: {
        id: string;
        name: string;
        slug: string;
    }[];
    };

    export default async function NoticeList() {
    // fetchNoticeList() が Notice[] を返す想定
    const notices: Notice[] = await fetchNoticeList();

    const publishedNotices = notices
        .filter((notice) => notice.status === "published")
        .sort(
        (a, b) =>
            new Date(b.publishedAt ?? 0).getTime() -
            new Date(a.publishedAt ?? 0).getTime()
        );

    return (
        <section className={styles.notice}>
        <div className={styles.noticeHeader}>
            <span className={styles.noticeLabel}>
            LATEST NEWS
            </span>
            <h2 className={styles.noticeTitle}>
            最新のお知らせ
            </h2>
        </div>

        <div className={styles.noticeList}>
            {publishedNotices.map((notice) => (
            <Link
                key={notice.id}
                href={`/notice/${notice.slug}`}
                className={styles.noticeItem}
            >
                <time
                className={styles.noticeDate}
                dateTime={notice.publishedAt ?? undefined}
                >
                {notice.publishedAt
                    ? new Date(notice.publishedAt)
                        .toLocaleDateString("ja-JP")
                        .replaceAll("/", ".")
                    : ""}
                </time>

                <div className={styles.noticeCategories}>
                {notice.categories.map((category) => (
                    <span
                    key={category.id}
                    className={styles.noticeCategory}
                    >
                    {category.name}
                    </span>
                ))}
                </div>

                <h3 className={styles.noticeItemTitle}>
                {notice.title}
                </h3>

                <span className={styles.noticeArrow}>
                →
                </span>
            </Link>
            ))}
        </div>
        </section>
    );
    }