import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { blogs } from "@/data/blogs";

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 container mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="font-display font-normal text-4xl mb-4">Blog Post Not Found</h1>
            <Link to="/blog">
              <Button variant="outline">Back to Blog</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <article className="container mx-auto px-6 py-12 max-w-[65ch]">
          <Link to="/blog">
            <Button variant="ghost" size="sm" className="mb-8 gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Button>
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-foreground mb-4">
              <Calendar className="w-4 h-4" />
              <span>{blog.date}</span>
            </div>
            
            <h1 className="font-display font-normal text-4xl md:text-5xl mb-4 leading-tight">
              {blog.title}
            </h1>
            
            <p className="text-lg text-foreground mb-6 leading-[1.7]">
              {blog.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {blog.component ? (
            <div className="mt-8 article-body">
              <blog.component />
            </div>
          ) : (
            <div className="prose-custom">
              <MarkdownRenderer content={blog.content || ''} />
            </div>
          )}
        </article>
      </main>
    </div>
  );
};

export default BlogDetail;
