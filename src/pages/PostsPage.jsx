import React from "react";
import Posts from "../components/Posts";

const PostsPage = () => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-xl font-medium mb-4">Postlar</h1>
      <Posts />
    </div>
  );
};

export default PostsPage; 