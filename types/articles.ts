import { Category } from "./categories";
import { Media } from "./Media";
import { Tag } from "./tags";

export type Article = {
    id :string,
  title :string,
  slug  :string ,
  description :string,
  content     :string,
  status      :"draft" | "published",
  thumbnailId:string | null,
  thumbnail   :Media | null,
  publishedAt :string | null,
  createdAt   :string,
  updatedAt   :string,
  categories  :Category[],
  tags        :Tag[],
}