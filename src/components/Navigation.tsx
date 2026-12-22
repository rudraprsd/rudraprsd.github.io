import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg hover:text-accent transition-colors">
            {/* <Code2 className="w-5 h-5 text-accent" /> */}
            <span>Rudra Prasad</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
