
import type { Article } from "@/types/articles";

const fetchArticleDetail = async (
  slug: string
): Promise<Article | null> => {
  const url = `${process.env.CMS_API_URL}/api/public/articles/${encodeURIComponent(slug)}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  console.log("API URL:", url);
  console.log("API STATUS:", response.status);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const body = await response.text();
    console.error("API ERROR:", body);

    throw new Error(
      `記事の取得に失敗しました (${response.status})`
    );
  }

  return (await response.json()) as Article;
};

export default fetchArticleDetail;
