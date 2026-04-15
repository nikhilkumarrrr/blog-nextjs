import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import BlogItem from './components/BlogItem'
import { getBlogs } from '@/lib/sanity/services'
import Link from 'next/link'


const page = async () => {
  const blogs = await getBlogs();

  return (
    <div>
      <Navbar />
      <HeroSection />
      <section className='px-6 py-10 m-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {
            blogs.map((blog) => (
              <BlogItem key={blog._id} blog={blog} />
            ))
          }
        </div>
        <div className='flex justify-center mt-6'>
          <Link href='/blogs'>
            <button className=' w-full text-2xl font-bold  text-violet-500 mt-6 cursor-pointer '>More Blogs</button>
          </Link>
        </div>

      </section>
    </div>
  )
}

export default page