import NoticeList from '@/components/notice/NoticeList'
import { Suspense } from 'react'
import styles from "../scss/Notice.module.scss";
import { Box } from '@mui/material';

export default function Page() {
  return (
    <main>
      <section className={styles.mv}>
        <div className={styles.mvInner}>
          <p className={styles.mvLabel}>
            NEWS / INFORMATION
          </p>

          <h1 className={styles.mvTitle}>
            お知らせ
          </h1>

          <p className={styles.mvText}>
            Sunrise CMSに関する最新情報をお届けします。
          </p>
        </div>
      </section>

      <Suspense fallback={<p>読み込み中...</p>}>
        <NoticeList />
      </Suspense>
    </main>
  );
}