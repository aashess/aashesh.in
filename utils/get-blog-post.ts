import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { blogSchema } from "../schema/blogSchema";
import { error } from "console";

export interface BlogPost {
  slug: string;
  title: string;
  description?: string;
  date: string;
  tags?: string;
  readingTime: number;
}

// Get all blog post from Content Library

export function getAllBlogPosts(): BlogPost[] {
  try {
    const contentDir = path.join(process.cwd(), "./content/blogs");
    console.log(contentDir);
    
    const files = fs.readdirSync(contentDir);    
    console.log(files);
    const posts = files
      .filter((file) => file.endsWith(".md"))
      .map((file) => {
        const filePath = path.join(contentDir, file);
        console.log(filePath);
        
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const { data, content } = matter(fileContent);
        const { success, data: ValidatedData } =  blogSchema.safeParse(data);
        // console.log("Success: ",success);
        
        if (!success) {
          console.error(`Invalid Formatter in ${file}`);
          return null;
        }
        return {
          ...ValidatedData,
          slug: file.replace(".md", ""),
          description:
            ValidatedData.description || "Read more about this topic..",
        };
      })
      .filter(Boolean) as BlogPost[];
    
    return posts.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch (error) {
    console.error("Error getting blog post.", error);
    return [];
  }
}
