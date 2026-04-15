import { client } from "./client";
import {
    BLOGS_QUERY,
    BLOG_QUERY,
    FEATURED_BLOGS_QUERY
} from "./queries";

//Get all blogs
export async function getBlogs(slug) {
    try {
        return await client.fetch(BLOGS_QUERY, { slug });
    } catch (error) {
        console.log("Error fetching blogs:", error);
        return [];
    }
}
//Get Single blog
export async function getBlog(slug) {
    try {
        return await client.fetch(BLOG_QUERY, { slug });
    } catch (error) {
        console.log("Error fetching blogs:", error);
        return null;
    }
}

//Get featured blogs
export async function getFeaturedBlogs() {
    try {
        return await client.fetch(FEATURED_BLOGS_QUERY);
    } catch (error) {
        console.log("Error fetching blogs:", error);
        return [];
    }
}