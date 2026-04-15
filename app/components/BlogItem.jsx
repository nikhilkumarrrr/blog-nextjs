import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/image";


export default function BlogItem({ blog }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300">

      {/* Blog Image */}
      <div className="overflow-hidden">
        <Image
          src={urlFor(blog.mainImage).url()}
          alt={blog.title}
          width={500}
          height={300}
          className="w-full h-52 object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Blog Content */}
      <div className="p-5">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 line-clamp-2">
          {blog.title}
        </h2>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm mt-2 line-clamp-3">
          {blog.excerpt}
        </p>

        {/* Categories */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {blog.categories?.map((cat, i) => (
            <span
              key={i}
              className="text-xs bg-gray-200 px-2 py-1 rounded"
            >
              {cat.title}
            </span>
          ))}
        </div>

        {/* Button */}
        <Link href={`/blog/${blog.slug.current}`}>
          <button className="mt-4 text-sm font-medium text-black border-b border-black hover:text-gray-600 hover:border-gray-600 transition">
            Read More →
          </button>
        </Link>
      </div>
    </div>

  );
}