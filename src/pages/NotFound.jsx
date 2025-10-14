import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Button from "@/components/ui/Button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E17]">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-100 mb-4">404</h1>
        <h2 className="text-4xl font-bold text-primary-500 mb-4">
          Page Not Found
        </h2>
        <p className="text-xl text-white mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button
            className="bg-primary-500 hover:bg-primary-600"
            variant="primary"
          >
            <Home className="h-4 w-4 mr-2" />
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
