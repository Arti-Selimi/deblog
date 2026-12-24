import { gql } from '@apollo/client';
import type * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
const defaultOptions = {} as const;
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

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CitationInput = {
  endOffset?: number | null | undefined;
  paragraphIndex?: number | null | undefined;
  startOffset?: number | null | undefined;
  text: string;
};

export type CreateBlogInput = {
  category?: string | null | undefined;
  content: string;
  published?: boolean | null | undefined;
  subtitle?: string | null | undefined;
  tags?: Array<string> | null | undefined;
  title: string;
};

export type CreateMarginInput = {
  blogId: string;
  citation?: CitationInput | null | undefined;
  citationId?: string | null | undefined;
  content: string;
  title?: string | null | undefined;
};

export type CreateReviewInput = {
  blogId: string;
  content: string;
  rating?: number | null | undefined;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type MarginFilter =
  | 'ALL'
  | 'MINE';

export type RegisterInput = {
  bio?: string | null | undefined;
  displayName: string;
  email: string;
  password: string;
  username: string;
};

export type UpdateBlogInput = {
  category?: string | null | undefined;
  content?: string | null | undefined;
  published?: boolean | null | undefined;
  subtitle?: string | null | undefined;
  tags?: Array<string> | null | undefined;
  title?: string | null | undefined;
};

export type UpdateMarginInput = {
  content: string;
  title?: string | null | undefined;
};

export type UpdateProfileInput = {
  bio?: string | null | undefined;
  displayName?: string | null | undefined;
  username?: string | null | undefined;
};

export type UpdateReviewInput = {
  content: string;
  rating?: number | null | undefined;
};

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { id: string, email: string | null, createdAt: string, profile: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } | null };

export type RegisterMutationVariables = Exact<{
  input: RegisterInput;
}>;


export type RegisterMutation = { register: { token: string, user: { id: string, email: string | null, createdAt: string, profile: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } } };

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { login: { token: string, user: { id: string, email: string | null, createdAt: string, profile: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: boolean };

export type FeaturedBlogQueryVariables = Exact<{ [key: string]: never; }>;


export type FeaturedBlogQuery = { featuredBlog: { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, body: { id: string, blogId: string, content: string, citations: Array<{ id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string }> } | null, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }>, reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } | null };

export type BlogQueryVariables = Exact<{
  idOrSlug: string;
}>;


export type BlogQuery = { blog: { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, body: { id: string, blogId: string, content: string, citations: Array<{ id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string }> } | null, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }>, reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } | null };

export type BlogsQueryVariables = Exact<{
  category?: string | null | undefined;
  tag?: string | null | undefined;
  search?: string | null | undefined;
  authorId?: string | null | undefined;
  includeDrafts?: boolean | null | undefined;
}>;


export type BlogsQuery = { blogs: Array<{ id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }> };

export type CreateBlogMutationVariables = Exact<{
  input: CreateBlogInput;
}>;


export type CreateBlogMutation = { createBlog: { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, body: { id: string, blogId: string, content: string, citations: Array<{ id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string }> } | null, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }>, reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } };

export type UpdateBlogMutationVariables = Exact<{
  id: string;
  input: UpdateBlogInput;
}>;


export type UpdateBlogMutation = { updateBlog: { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, body: { id: string, blogId: string, content: string, citations: Array<{ id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string }> } | null, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }>, reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } };

export type DeleteBlogMutationVariables = Exact<{
  id: string;
}>;


export type DeleteBlogMutation = { deleteBlog: boolean };

export type ProfileFieldsFragment = { id: string, userId: string, username: string, displayName: string, bio: string | null };

export type BlogSummaryFieldsFragment = { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null };

export type CitationFieldsFragment = { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string };

export type MarginFieldsFragment = { id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null };

export type ReviewFieldsFragment = { id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null };

export type BlogDetailFieldsFragment = { id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, body: { id: string, blogId: string, content: string, citations: Array<{ id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string }> } | null, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }>, reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null };

export type MarginsQueryVariables = Exact<{
  blogId: string;
  filter?: MarginFilter | null | undefined;
}>;


export type MarginsQuery = { margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }> };

export type MyMarginsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyMarginsQuery = { myMargins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, blog: { id: string, slug: string, title: string, category: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }> };

export type CreateMarginMutationVariables = Exact<{
  input: CreateMarginInput;
}>;


export type CreateMarginMutation = { createMargin: { id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null } };

export type UpdateMarginMutationVariables = Exact<{
  id: string;
  input: UpdateMarginInput;
}>;


export type UpdateMarginMutation = { updateMargin: { id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null } };

export type DeleteMarginMutationVariables = Exact<{
  id: string;
}>;


export type DeleteMarginMutation = { deleteMargin: boolean };

export type ProfileQueryVariables = Exact<{
  username: string;
}>;


export type ProfileQuery = { profile: { createdAt: string, id: string, userId: string, username: string, displayName: string, bio: string | null, user: { id: string, blogs: Array<{ id: string, userId: string, title: string, slug: string, subtitle: string | null, category: string, tags: Array<string>, published: boolean, readingTimeMinutes: number, marginCount: number, reviewCount: number, averageRating: number | null, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }>, margins: Array<{ id: string, blogId: string, userId: string, blogBodyId: string, citationId: string | null, title: string | null, content: string, createdAt: string, updatedAt: string, blog: { id: string, slug: string, title: string, category: string }, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null, citation: { id: string, blogBodyId: string, text: string, startOffset: number | null, endOffset: number | null, paragraphIndex: number | null, createdAt: string } | null }> } } | null };

export type ProfilesQueryVariables = Exact<{ [key: string]: never; }>;


export type ProfilesQuery = { profiles: Array<{ createdAt: string, id: string, userId: string, username: string, displayName: string, bio: string | null }> };

export type UpdateProfileMutationVariables = Exact<{
  input: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { updateProfile: { id: string, userId: string, username: string, displayName: string, bio: string | null } };

export type ReviewsQueryVariables = Exact<{
  blogId: string;
}>;


export type ReviewsQuery = { reviews: Array<{ id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null }> };

export type CreateReviewMutationVariables = Exact<{
  input: CreateReviewInput;
}>;


export type CreateReviewMutation = { createReview: { id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } };

export type UpdateReviewMutationVariables = Exact<{
  id: string;
  input: UpdateReviewInput;
}>;


export type UpdateReviewMutation = { updateReview: { id: string, blogId: string, userId: string, rating: number | null, content: string, createdAt: string, updatedAt: string, author: { id: string, userId: string, username: string, displayName: string, bio: string | null } | null } };

export type DeleteReviewMutationVariables = Exact<{
  id: string;
}>;


export type DeleteReviewMutation = { deleteReview: boolean };

export const ProfileFieldsFragmentDoc = gql`
    fragment ProfileFields on Profile {
  id
  userId
  username
  displayName
  bio
}
    `;
export const BlogSummaryFieldsFragmentDoc = gql`
    fragment BlogSummaryFields on Blog {
  id
  userId
  title
  slug
  subtitle
  category
  tags
  published
  readingTimeMinutes
  marginCount
  reviewCount
  averageRating
  createdAt
  updatedAt
  author {
    ...ProfileFields
  }
}
    `;
export const CitationFieldsFragmentDoc = gql`
    fragment CitationFields on Citation {
  id
  blogBodyId
  text
  startOffset
  endOffset
  paragraphIndex
  createdAt
}
    `;
export const MarginFieldsFragmentDoc = gql`
    fragment MarginFields on Margin {
  id
  blogId
  userId
  blogBodyId
  citationId
  title
  content
  createdAt
  updatedAt
  author {
    ...ProfileFields
  }
  citation {
    ...CitationFields
  }
}
    `;
export const ReviewFieldsFragmentDoc = gql`
    fragment ReviewFields on Review {
  id
  blogId
  userId
  rating
  content
  createdAt
  updatedAt
  author {
    ...ProfileFields
  }
}
    `;
export const BlogDetailFieldsFragmentDoc = gql`
    fragment BlogDetailFields on Blog {
  ...BlogSummaryFields
  body {
    id
    blogId
    content
    citations {
      ...CitationFields
    }
  }
  margins {
    ...MarginFields
  }
  reviews {
    ...ReviewFields
  }
}
    `;
export const MeDocument = gql`
    query Me {
  me {
    id
    email
    createdAt
    profile {
      ...ProfileFields
    }
  }
}
    ${ProfileFieldsFragmentDoc}`;

/**
 * __useMeQuery__
 *
 * To run a query within a React component, call `useMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MeQuery, MeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MeQuery, MeQueryVariables>(MeDocument, options);
      }
export function useMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
// @ts-ignore
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery | undefined, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
export type MeQueryHookResult = ReturnType<typeof useMeQuery>;
export type MeLazyQueryHookResult = ReturnType<typeof useMeLazyQuery>;
export type MeSuspenseQueryHookResult = ReturnType<typeof useMeSuspenseQuery>;
export type MeQueryResult = ApolloReactCommon.QueryResult<MeQuery, MeQueryVariables>;
export const RegisterDocument = gql`
    mutation Register($input: RegisterInput!) {
  register(input: $input) {
    token
    user {
      id
      email
      createdAt
      profile {
        ...ProfileFields
      }
    }
  }
}
    ${ProfileFieldsFragmentDoc}`;
export type RegisterMutationFn = ApolloReactCommon.MutationFunction<RegisterMutation, RegisterMutationVariables>;

/**
 * __useRegisterMutation__
 *
 * To run a mutation, you first call `useRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerMutation, { data, loading, error }] = useRegisterMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRegisterMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RegisterMutation, RegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RegisterMutation, RegisterMutationVariables>(RegisterDocument, options);
      }
export type RegisterMutationHookResult = ReturnType<typeof useRegisterMutation>;
export type RegisterMutationResult = ApolloReactCommon.MutationResult<RegisterMutation>;
export type RegisterMutationOptions = ApolloReactCommon.BaseMutationOptions<RegisterMutation, RegisterMutationVariables>;
export const LoginDocument = gql`
    mutation Login($input: LoginInput!) {
  login(input: $input) {
    token
    user {
      id
      email
      createdAt
      profile {
        ...ProfileFields
      }
    }
  }
}
    ${ProfileFieldsFragmentDoc}`;
export type LoginMutationFn = ApolloReactCommon.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = ApolloReactCommon.MutationResult<LoginMutation>;
export type LoginMutationOptions = ApolloReactCommon.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = gql`
    mutation Logout {
  logout
}
    `;
export type LogoutMutationFn = ApolloReactCommon.MutationFunction<LogoutMutation, LogoutMutationVariables>;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export type LogoutMutationResult = ApolloReactCommon.MutationResult<LogoutMutation>;
export type LogoutMutationOptions = ApolloReactCommon.BaseMutationOptions<LogoutMutation, LogoutMutationVariables>;
export const FeaturedBlogDocument = gql`
    query FeaturedBlog {
  featuredBlog {
    ...BlogDetailFields
  }
}
    ${BlogDetailFieldsFragmentDoc}
${BlogSummaryFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}
${MarginFieldsFragmentDoc}
${ReviewFieldsFragmentDoc}`;

/**
 * __useFeaturedBlogQuery__
 *
 * To run a query within a React component, call `useFeaturedBlogQuery` and pass it any options that fit your needs.
 * When your component renders, `useFeaturedBlogQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFeaturedBlogQuery({
 *   variables: {
 *   },
 * });
 */
export function useFeaturedBlogQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<FeaturedBlogQuery, FeaturedBlogQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FeaturedBlogQuery, FeaturedBlogQueryVariables>(FeaturedBlogDocument, options);
      }
export function useFeaturedBlogLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FeaturedBlogQuery, FeaturedBlogQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FeaturedBlogQuery, FeaturedBlogQueryVariables>(FeaturedBlogDocument, options);
        }
// @ts-ignore
export function useFeaturedBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FeaturedBlogQuery, FeaturedBlogQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FeaturedBlogQuery, FeaturedBlogQueryVariables>;
export function useFeaturedBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FeaturedBlogQuery, FeaturedBlogQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FeaturedBlogQuery | undefined, FeaturedBlogQueryVariables>;
export function useFeaturedBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FeaturedBlogQuery, FeaturedBlogQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FeaturedBlogQuery, FeaturedBlogQueryVariables>(FeaturedBlogDocument, options);
        }
export type FeaturedBlogQueryHookResult = ReturnType<typeof useFeaturedBlogQuery>;
export type FeaturedBlogLazyQueryHookResult = ReturnType<typeof useFeaturedBlogLazyQuery>;
export type FeaturedBlogSuspenseQueryHookResult = ReturnType<typeof useFeaturedBlogSuspenseQuery>;
export type FeaturedBlogQueryResult = ApolloReactCommon.QueryResult<FeaturedBlogQuery, FeaturedBlogQueryVariables>;
export const BlogDocument = gql`
    query Blog($idOrSlug: String!) {
  blog(idOrSlug: $idOrSlug) {
    ...BlogDetailFields
  }
}
    ${BlogDetailFieldsFragmentDoc}
${BlogSummaryFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}
${MarginFieldsFragmentDoc}
${ReviewFieldsFragmentDoc}`;

/**
 * __useBlogQuery__
 *
 * To run a query within a React component, call `useBlogQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogQuery({
 *   variables: {
 *      idOrSlug: // value for 'idOrSlug'
 *   },
 * });
 */
export function useBlogQuery(baseOptions: ApolloReactHooks.QueryHookOptions<BlogQuery, BlogQueryVariables> & ({ variables: BlogQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogQuery, BlogQueryVariables>(BlogDocument, options);
      }
export function useBlogLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogQuery, BlogQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogQuery, BlogQueryVariables>(BlogDocument, options);
        }
// @ts-ignore
export function useBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogQuery, BlogQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogQuery, BlogQueryVariables>;
export function useBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogQuery, BlogQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogQuery | undefined, BlogQueryVariables>;
export function useBlogSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogQuery, BlogQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogQuery, BlogQueryVariables>(BlogDocument, options);
        }
export type BlogQueryHookResult = ReturnType<typeof useBlogQuery>;
export type BlogLazyQueryHookResult = ReturnType<typeof useBlogLazyQuery>;
export type BlogSuspenseQueryHookResult = ReturnType<typeof useBlogSuspenseQuery>;
export type BlogQueryResult = ApolloReactCommon.QueryResult<BlogQuery, BlogQueryVariables>;
export const BlogsDocument = gql`
    query Blogs($category: String, $tag: String, $search: String, $authorId: ID, $includeDrafts: Boolean) {
  blogs(
    category: $category
    tag: $tag
    search: $search
    authorId: $authorId
    includeDrafts: $includeDrafts
  ) {
    ...BlogSummaryFields
  }
}
    ${BlogSummaryFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}`;

/**
 * __useBlogsQuery__
 *
 * To run a query within a React component, call `useBlogsQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogsQuery({
 *   variables: {
 *      category: // value for 'category'
 *      tag: // value for 'tag'
 *      search: // value for 'search'
 *      authorId: // value for 'authorId'
 *      includeDrafts: // value for 'includeDrafts'
 *   },
 * });
 */
export function useBlogsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlogsQuery, BlogsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogsQuery, BlogsQueryVariables>(BlogsDocument, options);
      }
export function useBlogsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogsQuery, BlogsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogsQuery, BlogsQueryVariables>(BlogsDocument, options);
        }
// @ts-ignore
export function useBlogsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogsQuery, BlogsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogsQuery, BlogsQueryVariables>;
export function useBlogsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogsQuery, BlogsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogsQuery | undefined, BlogsQueryVariables>;
export function useBlogsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogsQuery, BlogsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogsQuery, BlogsQueryVariables>(BlogsDocument, options);
        }
export type BlogsQueryHookResult = ReturnType<typeof useBlogsQuery>;
export type BlogsLazyQueryHookResult = ReturnType<typeof useBlogsLazyQuery>;
export type BlogsSuspenseQueryHookResult = ReturnType<typeof useBlogsSuspenseQuery>;
export type BlogsQueryResult = ApolloReactCommon.QueryResult<BlogsQuery, BlogsQueryVariables>;
export const CreateBlogDocument = gql`
    mutation CreateBlog($input: CreateBlogInput!) {
  createBlog(input: $input) {
    ...BlogDetailFields
  }
}
    ${BlogDetailFieldsFragmentDoc}
${BlogSummaryFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}
${MarginFieldsFragmentDoc}
${ReviewFieldsFragmentDoc}`;
export type CreateBlogMutationFn = ApolloReactCommon.MutationFunction<CreateBlogMutation, CreateBlogMutationVariables>;

/**
 * __useCreateBlogMutation__
 *
 * To run a mutation, you first call `useCreateBlogMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateBlogMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createBlogMutation, { data, loading, error }] = useCreateBlogMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateBlogMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateBlogMutation, CreateBlogMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateBlogMutation, CreateBlogMutationVariables>(CreateBlogDocument, options);
      }
export type CreateBlogMutationHookResult = ReturnType<typeof useCreateBlogMutation>;
export type CreateBlogMutationResult = ApolloReactCommon.MutationResult<CreateBlogMutation>;
export type CreateBlogMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateBlogMutation, CreateBlogMutationVariables>;
export const UpdateBlogDocument = gql`
    mutation UpdateBlog($id: ID!, $input: UpdateBlogInput!) {
  updateBlog(id: $id, input: $input) {
    ...BlogDetailFields
  }
}
    ${BlogDetailFieldsFragmentDoc}
${BlogSummaryFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}
${MarginFieldsFragmentDoc}
${ReviewFieldsFragmentDoc}`;
export type UpdateBlogMutationFn = ApolloReactCommon.MutationFunction<UpdateBlogMutation, UpdateBlogMutationVariables>;

/**
 * __useUpdateBlogMutation__
 *
 * To run a mutation, you first call `useUpdateBlogMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateBlogMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateBlogMutation, { data, loading, error }] = useUpdateBlogMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateBlogMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateBlogMutation, UpdateBlogMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateBlogMutation, UpdateBlogMutationVariables>(UpdateBlogDocument, options);
      }
export type UpdateBlogMutationHookResult = ReturnType<typeof useUpdateBlogMutation>;
export type UpdateBlogMutationResult = ApolloReactCommon.MutationResult<UpdateBlogMutation>;
export type UpdateBlogMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateBlogMutation, UpdateBlogMutationVariables>;
export const DeleteBlogDocument = gql`
    mutation DeleteBlog($id: ID!) {
  deleteBlog(id: $id)
}
    `;
export type DeleteBlogMutationFn = ApolloReactCommon.MutationFunction<DeleteBlogMutation, DeleteBlogMutationVariables>;

/**
 * __useDeleteBlogMutation__
 *
 * To run a mutation, you first call `useDeleteBlogMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteBlogMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteBlogMutation, { data, loading, error }] = useDeleteBlogMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteBlogMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteBlogMutation, DeleteBlogMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteBlogMutation, DeleteBlogMutationVariables>(DeleteBlogDocument, options);
      }
export type DeleteBlogMutationHookResult = ReturnType<typeof useDeleteBlogMutation>;
export type DeleteBlogMutationResult = ApolloReactCommon.MutationResult<DeleteBlogMutation>;
export type DeleteBlogMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteBlogMutation, DeleteBlogMutationVariables>;
export const MarginsDocument = gql`
    query Margins($blogId: ID!, $filter: MarginFilter) {
  margins(blogId: $blogId, filter: $filter) {
    ...MarginFields
  }
}
    ${MarginFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}`;

/**
 * __useMarginsQuery__
 *
 * To run a query within a React component, call `useMarginsQuery` and pass it any options that fit your needs.
 * When your component renders, `useMarginsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMarginsQuery({
 *   variables: {
 *      blogId: // value for 'blogId'
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function useMarginsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<MarginsQuery, MarginsQueryVariables> & ({ variables: MarginsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MarginsQuery, MarginsQueryVariables>(MarginsDocument, options);
      }
export function useMarginsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MarginsQuery, MarginsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MarginsQuery, MarginsQueryVariables>(MarginsDocument, options);
        }
// @ts-ignore
export function useMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MarginsQuery, MarginsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MarginsQuery, MarginsQueryVariables>;
export function useMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MarginsQuery, MarginsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MarginsQuery | undefined, MarginsQueryVariables>;
export function useMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MarginsQuery, MarginsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MarginsQuery, MarginsQueryVariables>(MarginsDocument, options);
        }
export type MarginsQueryHookResult = ReturnType<typeof useMarginsQuery>;
export type MarginsLazyQueryHookResult = ReturnType<typeof useMarginsLazyQuery>;
export type MarginsSuspenseQueryHookResult = ReturnType<typeof useMarginsSuspenseQuery>;
export type MarginsQueryResult = ApolloReactCommon.QueryResult<MarginsQuery, MarginsQueryVariables>;
export const MyMarginsDocument = gql`
    query MyMargins {
  myMargins {
    ...MarginFields
    blog {
      id
      slug
      title
      category
      author {
        ...ProfileFields
      }
    }
  }
}
    ${MarginFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}`;

/**
 * __useMyMarginsQuery__
 *
 * To run a query within a React component, call `useMyMarginsQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyMarginsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyMarginsQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyMarginsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyMarginsQuery, MyMarginsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyMarginsQuery, MyMarginsQueryVariables>(MyMarginsDocument, options);
      }
export function useMyMarginsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyMarginsQuery, MyMarginsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyMarginsQuery, MyMarginsQueryVariables>(MyMarginsDocument, options);
        }
// @ts-ignore
export function useMyMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MyMarginsQuery, MyMarginsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyMarginsQuery, MyMarginsQueryVariables>;
export function useMyMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyMarginsQuery, MyMarginsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyMarginsQuery | undefined, MyMarginsQueryVariables>;
export function useMyMarginsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyMarginsQuery, MyMarginsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyMarginsQuery, MyMarginsQueryVariables>(MyMarginsDocument, options);
        }
export type MyMarginsQueryHookResult = ReturnType<typeof useMyMarginsQuery>;
export type MyMarginsLazyQueryHookResult = ReturnType<typeof useMyMarginsLazyQuery>;
export type MyMarginsSuspenseQueryHookResult = ReturnType<typeof useMyMarginsSuspenseQuery>;
export type MyMarginsQueryResult = ApolloReactCommon.QueryResult<MyMarginsQuery, MyMarginsQueryVariables>;
export const CreateMarginDocument = gql`
    mutation CreateMargin($input: CreateMarginInput!) {
  createMargin(input: $input) {
    ...MarginFields
  }
}
    ${MarginFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}`;
export type CreateMarginMutationFn = ApolloReactCommon.MutationFunction<CreateMarginMutation, CreateMarginMutationVariables>;

/**
 * __useCreateMarginMutation__
 *
 * To run a mutation, you first call `useCreateMarginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateMarginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createMarginMutation, { data, loading, error }] = useCreateMarginMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateMarginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateMarginMutation, CreateMarginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateMarginMutation, CreateMarginMutationVariables>(CreateMarginDocument, options);
      }
export type CreateMarginMutationHookResult = ReturnType<typeof useCreateMarginMutation>;
export type CreateMarginMutationResult = ApolloReactCommon.MutationResult<CreateMarginMutation>;
export type CreateMarginMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateMarginMutation, CreateMarginMutationVariables>;
export const UpdateMarginDocument = gql`
    mutation UpdateMargin($id: ID!, $input: UpdateMarginInput!) {
  updateMargin(id: $id, input: $input) {
    ...MarginFields
  }
}
    ${MarginFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${CitationFieldsFragmentDoc}`;
export type UpdateMarginMutationFn = ApolloReactCommon.MutationFunction<UpdateMarginMutation, UpdateMarginMutationVariables>;

/**
 * __useUpdateMarginMutation__
 *
 * To run a mutation, you first call `useUpdateMarginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMarginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateMarginMutation, { data, loading, error }] = useUpdateMarginMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateMarginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateMarginMutation, UpdateMarginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateMarginMutation, UpdateMarginMutationVariables>(UpdateMarginDocument, options);
      }
export type UpdateMarginMutationHookResult = ReturnType<typeof useUpdateMarginMutation>;
export type UpdateMarginMutationResult = ApolloReactCommon.MutationResult<UpdateMarginMutation>;
export type UpdateMarginMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateMarginMutation, UpdateMarginMutationVariables>;
export const DeleteMarginDocument = gql`
    mutation DeleteMargin($id: ID!) {
  deleteMargin(id: $id)
}
    `;
export type DeleteMarginMutationFn = ApolloReactCommon.MutationFunction<DeleteMarginMutation, DeleteMarginMutationVariables>;

/**
 * __useDeleteMarginMutation__
 *
 * To run a mutation, you first call `useDeleteMarginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteMarginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteMarginMutation, { data, loading, error }] = useDeleteMarginMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteMarginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteMarginMutation, DeleteMarginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteMarginMutation, DeleteMarginMutationVariables>(DeleteMarginDocument, options);
      }
export type DeleteMarginMutationHookResult = ReturnType<typeof useDeleteMarginMutation>;
export type DeleteMarginMutationResult = ApolloReactCommon.MutationResult<DeleteMarginMutation>;
export type DeleteMarginMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteMarginMutation, DeleteMarginMutationVariables>;
export const ProfileDocument = gql`
    query Profile($username: String!) {
  profile(username: $username) {
    ...ProfileFields
    createdAt
    user {
      id
      blogs {
        ...BlogSummaryFields
      }
      margins {
        ...MarginFields
        blog {
          id
          slug
          title
          category
        }
      }
    }
  }
}
    ${ProfileFieldsFragmentDoc}
${BlogSummaryFieldsFragmentDoc}
${MarginFieldsFragmentDoc}
${CitationFieldsFragmentDoc}`;

/**
 * __useProfileQuery__
 *
 * To run a query within a React component, call `useProfileQuery` and pass it any options that fit your needs.
 * When your component renders, `useProfileQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useProfileQuery({
 *   variables: {
 *      username: // value for 'username'
 *   },
 * });
 */
export function useProfileQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ProfileQuery, ProfileQueryVariables> & ({ variables: ProfileQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ProfileQuery, ProfileQueryVariables>(ProfileDocument, options);
      }
export function useProfileLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ProfileQuery, ProfileQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ProfileQuery, ProfileQueryVariables>(ProfileDocument, options);
        }
// @ts-ignore
export function useProfileSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ProfileQuery, ProfileQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ProfileQuery, ProfileQueryVariables>;
export function useProfileSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ProfileQuery, ProfileQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ProfileQuery | undefined, ProfileQueryVariables>;
export function useProfileSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ProfileQuery, ProfileQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ProfileQuery, ProfileQueryVariables>(ProfileDocument, options);
        }
export type ProfileQueryHookResult = ReturnType<typeof useProfileQuery>;
export type ProfileLazyQueryHookResult = ReturnType<typeof useProfileLazyQuery>;
export type ProfileSuspenseQueryHookResult = ReturnType<typeof useProfileSuspenseQuery>;
export type ProfileQueryResult = ApolloReactCommon.QueryResult<ProfileQuery, ProfileQueryVariables>;
export const ProfilesDocument = gql`
    query Profiles {
  profiles {
    ...ProfileFields
    createdAt
  }
}
    ${ProfileFieldsFragmentDoc}`;

/**
 * __useProfilesQuery__
 *
 * To run a query within a React component, call `useProfilesQuery` and pass it any options that fit your needs.
 * When your component renders, `useProfilesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useProfilesQuery({
 *   variables: {
 *   },
 * });
 */
export function useProfilesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ProfilesQuery, ProfilesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ProfilesQuery, ProfilesQueryVariables>(ProfilesDocument, options);
      }
export function useProfilesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ProfilesQuery, ProfilesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ProfilesQuery, ProfilesQueryVariables>(ProfilesDocument, options);
        }
// @ts-ignore
export function useProfilesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ProfilesQuery, ProfilesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ProfilesQuery, ProfilesQueryVariables>;
export function useProfilesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ProfilesQuery, ProfilesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ProfilesQuery | undefined, ProfilesQueryVariables>;
export function useProfilesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ProfilesQuery, ProfilesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ProfilesQuery, ProfilesQueryVariables>(ProfilesDocument, options);
        }
export type ProfilesQueryHookResult = ReturnType<typeof useProfilesQuery>;
export type ProfilesLazyQueryHookResult = ReturnType<typeof useProfilesLazyQuery>;
export type ProfilesSuspenseQueryHookResult = ReturnType<typeof useProfilesSuspenseQuery>;
export type ProfilesQueryResult = ApolloReactCommon.QueryResult<ProfilesQuery, ProfilesQueryVariables>;
export const UpdateProfileDocument = gql`
    mutation UpdateProfile($input: UpdateProfileInput!) {
  updateProfile(input: $input) {
    ...ProfileFields
  }
}
    ${ProfileFieldsFragmentDoc}`;
export type UpdateProfileMutationFn = ApolloReactCommon.MutationFunction<UpdateProfileMutation, UpdateProfileMutationVariables>;

/**
 * __useUpdateProfileMutation__
 *
 * To run a mutation, you first call `useUpdateProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProfileMutation, { data, loading, error }] = useUpdateProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateProfileMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateProfileMutation, UpdateProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateProfileMutation, UpdateProfileMutationVariables>(UpdateProfileDocument, options);
      }
export type UpdateProfileMutationHookResult = ReturnType<typeof useUpdateProfileMutation>;
export type UpdateProfileMutationResult = ApolloReactCommon.MutationResult<UpdateProfileMutation>;
export type UpdateProfileMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateProfileMutation, UpdateProfileMutationVariables>;
export const ReviewsDocument = gql`
    query Reviews($blogId: ID!) {
  reviews(blogId: $blogId) {
    ...ReviewFields
  }
}
    ${ReviewFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}`;

/**
 * __useReviewsQuery__
 *
 * To run a query within a React component, call `useReviewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useReviewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useReviewsQuery({
 *   variables: {
 *      blogId: // value for 'blogId'
 *   },
 * });
 */
export function useReviewsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ReviewsQuery, ReviewsQueryVariables> & ({ variables: ReviewsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
      }
export function useReviewsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
        }
// @ts-ignore
export function useReviewsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ReviewsQuery, ReviewsQueryVariables>;
export function useReviewsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ReviewsQuery | undefined, ReviewsQueryVariables>;
export function useReviewsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
        }
export type ReviewsQueryHookResult = ReturnType<typeof useReviewsQuery>;
export type ReviewsLazyQueryHookResult = ReturnType<typeof useReviewsLazyQuery>;
export type ReviewsSuspenseQueryHookResult = ReturnType<typeof useReviewsSuspenseQuery>;
export type ReviewsQueryResult = ApolloReactCommon.QueryResult<ReviewsQuery, ReviewsQueryVariables>;
export const CreateReviewDocument = gql`
    mutation CreateReview($input: CreateReviewInput!) {
  createReview(input: $input) {
    ...ReviewFields
  }
}
    ${ReviewFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}`;
export type CreateReviewMutationFn = ApolloReactCommon.MutationFunction<CreateReviewMutation, CreateReviewMutationVariables>;

/**
 * __useCreateReviewMutation__
 *
 * To run a mutation, you first call `useCreateReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createReviewMutation, { data, loading, error }] = useCreateReviewMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateReviewMutation, CreateReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateReviewMutation, CreateReviewMutationVariables>(CreateReviewDocument, options);
      }
export type CreateReviewMutationHookResult = ReturnType<typeof useCreateReviewMutation>;
export type CreateReviewMutationResult = ApolloReactCommon.MutationResult<CreateReviewMutation>;
export type CreateReviewMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateReviewMutation, CreateReviewMutationVariables>;
export const UpdateReviewDocument = gql`
    mutation UpdateReview($id: ID!, $input: UpdateReviewInput!) {
  updateReview(id: $id, input: $input) {
    ...ReviewFields
  }
}
    ${ReviewFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}`;
export type UpdateReviewMutationFn = ApolloReactCommon.MutationFunction<UpdateReviewMutation, UpdateReviewMutationVariables>;

/**
 * __useUpdateReviewMutation__
 *
 * To run a mutation, you first call `useUpdateReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateReviewMutation, { data, loading, error }] = useUpdateReviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateReviewMutation, UpdateReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateReviewMutation, UpdateReviewMutationVariables>(UpdateReviewDocument, options);
      }
export type UpdateReviewMutationHookResult = ReturnType<typeof useUpdateReviewMutation>;
export type UpdateReviewMutationResult = ApolloReactCommon.MutationResult<UpdateReviewMutation>;
export type UpdateReviewMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateReviewMutation, UpdateReviewMutationVariables>;
export const DeleteReviewDocument = gql`
    mutation DeleteReview($id: ID!) {
  deleteReview(id: $id)
}
    `;
export type DeleteReviewMutationFn = ApolloReactCommon.MutationFunction<DeleteReviewMutation, DeleteReviewMutationVariables>;

/**
 * __useDeleteReviewMutation__
 *
 * To run a mutation, you first call `useDeleteReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteReviewMutation, { data, loading, error }] = useDeleteReviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteReviewMutation, DeleteReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteReviewMutation, DeleteReviewMutationVariables>(DeleteReviewDocument, options);
      }
export type DeleteReviewMutationHookResult = ReturnType<typeof useDeleteReviewMutation>;
export type DeleteReviewMutationResult = ApolloReactCommon.MutationResult<DeleteReviewMutation>;
export type DeleteReviewMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteReviewMutation, DeleteReviewMutationVariables>;