export type Notice = {
  id: string;
  title: string;
  slug: string;
  sections: NoticeSection[];
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
  status: "draft" | "published";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
export type NoticeSection = {
  heading: string;
  body: string;
};