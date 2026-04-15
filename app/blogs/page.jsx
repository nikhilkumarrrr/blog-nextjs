import React from 'react'
import BlogItem from '../components/BlogItem';
import { getBlogs } from '@/lib/sanity/services';

const BlogsPage = async () => {
    const blogs = await getBlogs();
    return (
        <div className='p-6 grid grid-cols-1 md:grid-cols-3 gap-6'>
            {
                blogs.map((blog) => (
                    <BlogItem key={blog._id} blog={blog} />
                ))
            }
        </div>
    )
}

export default BlogsPage