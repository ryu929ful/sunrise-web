
export type WorkThumbnail = {
  id: string;
  url: string;
  fileName: string;
};
export type Work = {
id: string;
  title: string;
  slug: string;
  description: string;
  technologyIds: string[];
  thumbnail: WorkThumbnail | null;
  githubUrl: string | null;
  demoUrl: string | null;
  createdAt: string;
}