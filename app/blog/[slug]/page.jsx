import { urlFor } from "@/image";
import { getBlog } from "@/lib/sanity/services";
import { PortableText } from "next-sanity";
import Image from "next/image";

export default async function BlogPage({ params }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (!blog) {
        return <div>Blog not found</div>;
    }

    const imageUrl = blog?.mainImage
        ? urlFor(blog.mainImage).url()
        : "/placeholder.jpg";

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            {/* Title */}
            <h1 className="text-3xl font-bold mb-4">
                {blog.title}
            </h1>

            {/* Image */}
            <Image
                src={imageUrl}
                width={800}
                height={400}
                alt={blog.title || "Blog image"}
                className="w-full h-80 object-cover rounded-lg mb-6"
            />

            {/* Author */}
            <p className="text-sm text-gray-500 mb-2">
                By {blog.author?.name || "Unknown"}
            </p>

            {/* Excerpt */}
            <p className="text-gray-700 mb-4">
                {blog.excerpt}
            </p>

            {/* Content */}
            <div className="prose max-w-none">
                <PortableText value={blog.content} />
            </div>
        </div>
    );
}