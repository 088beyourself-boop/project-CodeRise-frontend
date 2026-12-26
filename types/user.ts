export type ArticleId = string;

export type User = {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  articlesAmount?: number;
  savedArticles?: ArticleId[];
  createdAt: string;
  updatedAt: string;
};
