import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { projects } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 container mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="font-display font-normal text-4xl mb-4">Project Not Found</h1>
            <Link to="/projects">
              <Button variant="outline">Back to Projects</Button>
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
          <Link to="/projects">
            <Button variant="ghost" size="sm" className="mb-8 gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Button>
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-foreground mb-4">
              <Calendar className="w-4 h-4" />
              <span>{project.date}</span>
            </div>
            
            <h1 className="font-display font-normal text-4xl md:text-5xl mb-4 leading-tight">
              {project.title}
            </h1>
            
            <p className="text-lg text-foreground mb-6 leading-[1.7]">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Render custom component if available, otherwise use markdown */}
          {project.component ? (
            <div className="mt-8 article-body">
              <project.component />
            </div>
          ) : (
            <div className="prose-custom">
              <MarkdownRenderer content={project.content || ''} />
            </div>
          )}
        </article>
      </main>
    </div>
  );
};

export default ProjectDetail;
