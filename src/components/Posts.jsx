import React, { useState, useEffect } from "react";
import { api } from "../api";
import { useGetValues } from "../hooks/useGetValues";

const initialState = {
  title: "",
  views: "",
  category: "technology",
  isPublished: false
};

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { formData, handleChange, setFormData } = useGetValues(initialState);

  const fetchPosts = async () => {
    try {
      const response = await api.get("posts");
      setPosts(response.data);
    } catch (error) {
      console.error("Xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("posts", {
        ...formData,
        views: Number(formData.views)
      });
      setFormData(initialState);
      fetchPosts();
    } catch (error) {
      console.error("Xatolik:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`posts/${id}`);
      fetchPosts();
    } catch (error) {
      console.error("Xatolik:", error);
    }
  };

  if (loading) {
    return <div className="text-center p-4">Yuklanmoqda...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-medium mb-4">Yangi post</h2>
      
      <form onSubmit={handleSubmit} className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Nomi</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Ko'rishlar</label>
            <input
              type="number"
              name="views"
              value={formData.views}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Kategoriya</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input"
            >
              <option value="technology">Texnologiya</option>
              <option value="science">Fan</option>
              <option value="sports">Sport</option>
              <option value="politics">Siyosat</option>
              <option value="entertainment">Ko'ngil ochar</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="isPublished"
              checked={formData.isPublished}
              onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
              className="mr-2"
            />
            <span className="text-sm">Nashr etilgan</span>
          </label>
        </div>
        
        <div className="mt-4">
          <button type="submit" className="btn btn-primary">
            Qo'shish
          </button>
        </div>
      </form>

      <div className="card">
        <h3 className="text-lg font-medium mb-4">Postlar ({posts.length})</h3>
        {posts.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            Postlar yo'q
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <div key={post.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                <div>
                  <h4 className="font-medium">{post.title}</h4>
                  <p className="text-sm text-gray-600">
                    {post.views} ko'rish, {post.category || 'N/A'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {post.isPublished && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                      Nashr
                    </span>
                  )}
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="btn btn-danger"
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Posts;
