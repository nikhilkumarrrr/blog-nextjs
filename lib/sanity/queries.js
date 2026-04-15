
// Get all blogs 
export const BLOGS_QUERY = `
    *[_type=="blog"]|order(publishedAt desc){
    _id,
    title,
    slug,
    mainImage,
    excerpt,
    publishedAt,
    content,
    featured,
    author->{
    name,
    image
    },

    categories[]->{
    title,
    'slug':slug
    }

    }
`

// Get single blog (by slug)

export const BLOG_QUERY = `
    *[_type=="blog" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    mainImage,
    content,
    excerpt,
    publishedAt,
    featured,
    author->{
    name,
    image
    },

    categories[]->{
    title,
    slug
    }

    }
`
export const FEATURED_BLOGS_QUERY = `
    *[_type=="blog" && featured == true] | order(publishedAtdesc){
    _id,
    title,
    slug,
    mainImage,
    }
`