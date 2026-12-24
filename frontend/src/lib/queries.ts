export const PROFILE_FIELDS = `
  id
  userId
  username
  displayName
  bio
`;

export const BLOG_SUMMARY_FIELDS = `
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
    ${PROFILE_FIELDS}
  }
`;

export const MARGIN_FIELDS = `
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
    ${PROFILE_FIELDS}
  }
  citation {
    id
    blogBodyId
    text
    startOffset
    endOffset
    paragraphIndex
    createdAt
  }
`;

export const REVIEW_FIELDS = `
  id
  blogId
  userId
  rating
  content
  createdAt
  updatedAt
  author {
    ${PROFILE_FIELDS}
  }
`;

export const BLOG_DETAIL_FIELDS = `
  ${BLOG_SUMMARY_FIELDS}
  body {
    id
    blogId
    content
    citations {
      id
      blogBodyId
      text
      startOffset
      endOffset
      paragraphIndex
      createdAt
    }
  }
  margins {
    ${MARGIN_FIELDS}
  }
  reviews {
    ${REVIEW_FIELDS}
  }
`;

export const ME_QUERY = `
  query Me {
    me {
      id
      email
      createdAt
      profile {
        ${PROFILE_FIELDS}
      }
    }
  }
`;

export const FEATURED_BLOG_QUERY = `
  query FeaturedBlog {
    featuredBlog {
      ${BLOG_DETAIL_FIELDS}
    }
  }
`;

export const BLOG_QUERY = `
  query Blog($idOrSlug: String!) {
    blog(idOrSlug: $idOrSlug) {
      ${BLOG_DETAIL_FIELDS}
    }
  }
`;

export const BLOGS_QUERY = `
  query Blogs($category: String, $tag: String, $search: String, $authorId: ID, $includeDrafts: Boolean) {
    blogs(
      category: $category
      tag: $tag
      search: $search
      authorId: $authorId
      includeDrafts: $includeDrafts
    ) {
      ${BLOG_SUMMARY_FIELDS}
    }
  }
`;

export const MY_MARGINS_QUERY = `
  query MyMargins {
    myMargins {
      ${MARGIN_FIELDS}
      blog {
        id
        slug
        title
        category
        author {
          ${PROFILE_FIELDS}
        }
      }
    }
  }
`;

export const PROFILE_QUERY = `
  query Profile($username: String!) {
    profile(username: $username) {
      ${PROFILE_FIELDS}
      createdAt
      user {
        id
        blogs {
          ${BLOG_SUMMARY_FIELDS}
        }
        margins {
          ${MARGIN_FIELDS}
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
`;

export const REGISTER_MUTATION = `
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        email
        profile {
          ${PROFILE_FIELDS}
        }
      }
    }
  }
`;

export const LOGIN_MUTATION = `
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        email
        profile {
          ${PROFILE_FIELDS}
        }
      }
    }
  }
`;

export const LOGOUT_MUTATION = `
  mutation Logout {
    logout
  }
`;

export const UPDATE_PROFILE_MUTATION = `
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      ${PROFILE_FIELDS}
    }
  }
`;

export const CREATE_BLOG_MUTATION = `
  mutation CreateBlog($input: CreateBlogInput!) {
    createBlog(input: $input) {
      ${BLOG_DETAIL_FIELDS}
    }
  }
`;

export const UPDATE_BLOG_MUTATION = `
  mutation UpdateBlog($id: ID!, $input: UpdateBlogInput!) {
    updateBlog(id: $id, input: $input) {
      ${BLOG_DETAIL_FIELDS}
    }
  }
`;

export const DELETE_BLOG_MUTATION = `
  mutation DeleteBlog($id: ID!) {
    deleteBlog(id: $id)
  }
`;

export const CREATE_MARGIN_MUTATION = `
  mutation CreateMargin($input: CreateMarginInput!) {
    createMargin(input: $input) {
      ${MARGIN_FIELDS}
    }
  }
`;

export const UPDATE_MARGIN_MUTATION = `
  mutation UpdateMargin($id: ID!, $input: UpdateMarginInput!) {
    updateMargin(id: $id, input: $input) {
      ${MARGIN_FIELDS}
    }
  }
`;

export const DELETE_MARGIN_MUTATION = `
  mutation DeleteMargin($id: ID!) {
    deleteMargin(id: $id)
  }
`;

export const CREATE_REVIEW_MUTATION = `
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
      ${REVIEW_FIELDS}
    }
  }
`;

export const UPDATE_REVIEW_MUTATION = `
  mutation UpdateReview($id: ID!, $input: UpdateReviewInput!) {
    updateReview(id: $id, input: $input) {
      ${REVIEW_FIELDS}
    }
  }
`;

export const DELETE_REVIEW_MUTATION = `
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id)
  }
`;
