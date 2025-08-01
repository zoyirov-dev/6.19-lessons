import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import UsersPage from "./pages/UsersPage";
import PostsPage from "./pages/PostsPage";
import FormExamplePage from "./pages/FormExamplePage";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/posts" element={<PostsPage />} />
            <Route path="/form-example" element={<FormExamplePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;