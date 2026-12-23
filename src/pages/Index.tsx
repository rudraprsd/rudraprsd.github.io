import CreditsFooter from "@/components/CreditsFooter";
import { Github, Linkedin, Mail } from "lucide-react";

const Index = () => {
  return (
    <>
      <main className="flex-1" />
      <div className="flex items-center justify-center gap-4 py-6">
        <a
          href="https://github.com/rudraprsd"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="p-2.5 rounded-lg border border-border text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/rudra-prasad-sahu/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="p-2.5 rounded-lg border border-border text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>
        <a
          href="mailto:rudraprasad01@outlook.com"
          aria-label="Email"
          className="p-2.5 rounded-lg border border-border text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          <Mail className="w-5 h-5" />
        </a>
      </div>
      <CreditsFooter />
    </>
  );
};

export default Index;
