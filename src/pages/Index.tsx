import Navigation from "@/components/Navigation";
import CreditsFooter from "@/components/CreditsFooter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/projects">
                <Button size="lg" className="gap-2">
                  View Projects <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/blog">
                  <Button size="lg" variant="outline">
                    Read Blog
                  </Button>
              </Link>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="https://github.com/rudraprsd" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/rudra-prasad-sahu/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:rudraprasad01@outlook.com"
                className="p-3 rounded-lg border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <CreditsFooter />
    </div>
  );
};

export default Index;
