export interface Profile {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  bio: string | null;
  createdAt?: string;
}

export interface User {
  id: string;
  email: string;
  profile: Profile | null;
  createdAt?: string;
}

export interface Citation {
  id: string;
  blogBodyId: string;
  text: string;
  startOffset: number | null;
  endOffset: number | null;
  paragraphIndex: number | null;
  createdAt: string;
}

export interface Margin {
  id: string;
  blogId: string;
  userId: string;
  blogBodyId: string;
  citationId: string | null;
  title: string | null;
  content: string;
  author: Profile | null;
  citation: Citation | null;
  blog?: {
    id: string;
    slug: string;
    title: string;
    category: string;
    author: Profile | null;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  blogId: string;
  userId: string;
  rating: number | null;
  content: string;
  author: Profile | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogBody {
  id: string;
  blogId: string;
  content: string;
  citations: Citation[];
}

export interface BlogSummary {
  id: string;
  userId: string;
  title: string;
  slug: string;
  subtitle: string | null;
  category: string;
  tags: string[];
  published: boolean;
  readingTimeMinutes: number;
  author: Profile | null;
  marginCount: number;
  reviewCount: number;
  averageRating: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogDetail extends BlogSummary {
  body: BlogBody | null;
  margins: Margin[];
  reviews: Review[];
}

export interface AuthPayload {
  token: string;
  user: User;
}
