import NoticeDetail from "@/components/notice/NoticeDetail";
import styles from "../../scss/NoticeDetail.module.scss";
import { Suspense } from "react";
type Props = {
  params: Promise<{ slug: string }>;
};

export default function Page({ params }: Props) {
  return (
    <main>
      <section className={styles.mv}>
        <div className={styles.mvInner}>
          <span className={styles.mvLabel}>
            NEWS / DETAIL
          </span>
          <h1 className={styles.mvTitle}>
            お知らせ詳細
          </h1>
        </div>
      </section>

      <Suspense fallback={<p>お知らせを読み込み中...</p>}>
        <NoticeDetail params={params} />
      </Suspense>
    </main>
  );
}