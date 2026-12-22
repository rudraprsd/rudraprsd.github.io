import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="container mx-auto px-6 pt-10 pb-4">
        <div className="flex items-center justify-center">
          <Link
            to="/"
            className="font-display font-normal text-4xl text-foreground hover:opacity-70 transition-opacity"
          >
            Rudra.
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
