import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center h-12">
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive("/") 
                  ? "text-black" 
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Bosh sahifa
            </Link>
            <Link
              to="/users"
              className={`text-sm font-medium transition-colors ${
                isActive("/users") 
                  ? "text-black" 
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Foydalanuvchilar
            </Link>
            <Link
              to="/posts"
              className={`text-sm font-medium transition-colors ${
                isActive("/posts") 
                  ? "text-black" 
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Postlar
            </Link>
            <Link
              to="/form-example"
              className={`text-sm font-medium transition-colors ${
                isActive("/form-example") 
                  ? "text-black" 
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Form misoli
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 