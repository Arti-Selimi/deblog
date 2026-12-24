export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AuthPayload = {
  __typename?: 'AuthPayload';
  token: Scalars['String']['output'];
  user: User;
};

export type Blog = {
  __typename?: 'Blog';
  author?: Maybe<Profile>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  body?: Maybe<BlogBody>;
  category: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  marginCount: Scalars['Int']['output'];
  margins: Array<Margin>;
  published: Scalars['Boolean']['output'];
  readingTimeMinutes: Scalars['Int']['output'];
  reviewCount: Scalars['Int']['output'];
  reviews: Array<Review>;
  slug: Scalars['String']['output'];
  subtitle?: Maybe<Scalars['String']['output']>;
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['String']['output'];
  user: User;
  userId: Scalars['ID']['output'];
};

export type BlogBody = {
  __typename?: 'BlogBody';
  blogId: Scalars['ID']['output'];
  citations: Array<Citation>;
  content: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  margins: Array<Margin>;
};

export type Citation = {
  __typename?: 'Citation';
  blogBodyId: Scalars['ID']['output'];
  createdAt: Scalars['String']['output'];
  endOffset?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  margins: Array<Margin>;
  paragraphIndex?: Maybe<Scalars['Int']['output']>;
  startOffset?: Maybe<Scalars['Int']['output']>;
  text: Scalars['String']['output'];
};

export type CitationInput = {
  endOffset?: InputMaybe<Scalars['Int']['input']>;
  paragraphIndex?: InputMaybe<Scalars['Int']['input']>;
  startOffset?: InputMaybe<Scalars['Int']['input']>;
  text: Scalars['String']['input'];
};

export type CreateBlogInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  content: Scalars['String']['input'];
  published?: InputMaybe<Scalars['Boolean']['input']>;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  title: Scalars['String']['input'];
};

export type CreateMarginInput = {
  blogId: Scalars['ID']['input'];
  citation?: InputMaybe<CitationInput>;
  citationId?: InputMaybe<Scalars['ID']['input']>;
  content: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type CreateReviewInput = {
  blogId: Scalars['ID']['input'];
  content: Scalars['String']['input'];
  rating?: InputMaybe<Scalars['Int']['input']>;
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Margin = {
  __typename?: 'Margin';
  author?: Maybe<Profile>;
  blog: Blog;
  blogBodyId: Scalars['ID']['output'];
  blogId: Scalars['ID']['output'];
  citation?: Maybe<Citation>;
  citationId?: Maybe<Scalars['ID']['output']>;
  content: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  title?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['String']['output'];
  user: User;
  userId: Scalars['ID']['output'];
};

export enum MarginFilter {
  All = 'ALL',
  Mine = 'MINE'
}

export type Mutation = {
  __typename?: 'Mutation';
  createBlog: Blog;
  createMargin: Margin;
  createReview: Review;
  deleteBlog: Scalars['Boolean']['output'];
  deleteMargin: Scalars['Boolean']['output'];
  deleteReview: Scalars['Boolean']['output'];
  login: AuthPayload;
  logout: Scalars['Boolean']['output'];
  register: AuthPayload;
  updateBlog: Blog;
  updateMargin: Margin;
  updateProfile: Profile;
  updateReview: Review;
};


export type MutationCreateBlogArgs = {
  input: CreateBlogInput;
};


export type MutationCreateMarginArgs = {
  input: CreateMarginInput;
};


export type MutationCreateReviewArgs = {
  input: CreateReviewInput;
};


export type MutationDeleteBlogArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteMarginArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteReviewArgs = {
  id: Scalars['ID']['input'];
};


export type MutationLoginArgs = {
  input: LoginInput;
};


export type MutationRegisterArgs = {
  input: RegisterInput;
};


export type MutationUpdateBlogArgs = {
  id: Scalars['ID']['input'];
  input: UpdateBlogInput;
};


export type MutationUpdateMarginArgs = {
  id: Scalars['ID']['input'];
  input: UpdateMarginInput;
};


export type MutationUpdateProfileArgs = {
  input: UpdateProfileInput;
};


export type MutationUpdateReviewArgs = {
  id: Scalars['ID']['input'];
  input: UpdateReviewInput;
};

export type Profile = {
  __typename?: 'Profile';
  bio?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['String']['output'];
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['String']['output'];
  user: User;
  userId: Scalars['ID']['output'];
  username: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  blog?: Maybe<Blog>;
  blogs: Array<Blog>;
  featuredBlog?: Maybe<Blog>;
  health: Scalars['String']['output'];
  margins: Array<Margin>;
  me?: Maybe<User>;
  myMargins: Array<Margin>;
  profile?: Maybe<Profile>;
  profiles: Array<Profile>;
  reviews: Array<Review>;
};


export type QueryBlogArgs = {
  idOrSlug: Scalars['String']['input'];
};


export type QueryBlogsArgs = {
  authorId?: InputMaybe<Scalars['ID']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  includeDrafts?: InputMaybe<Scalars['Boolean']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  tag?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMarginsArgs = {
  blogId: Scalars['ID']['input'];
  filter?: InputMaybe<MarginFilter>;
};


export type QueryProfileArgs = {
  username: Scalars['String']['input'];
};


export type QueryReviewsArgs = {
  blogId: Scalars['ID']['input'];
};

export type RegisterInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  displayName: Scalars['String']['input'];
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type Review = {
  __typename?: 'Review';
  author?: Maybe<Profile>;
  blog: Blog;
  blogId: Scalars['ID']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  rating?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['String']['output'];
  user: User;
  userId: Scalars['ID']['output'];
};

export type UpdateBlogInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  published?: InputMaybe<Scalars['Boolean']['input']>;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateMarginInput = {
  content: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateProfileInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateReviewInput = {
  content: Scalars['String']['input'];
  rating?: InputMaybe<Scalars['Int']['input']>;
};

export type User = {
  __typename?: 'User';
  blogs: Array<Blog>;
  createdAt: Scalars['String']['output'];
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  margins: Array<Margin>;
  profile?: Maybe<Profile>;
  reviews: Array<Review>;
};
