import { Link, Route, Routes } from "react-router-dom";
import Landing from "./components/pages/Landing";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import AuthPage from "./components/pages/AuthPage";

function App() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* ✅ Navigation Bar */}
      <div className="flex gap-4 p-4 border-b">
        <Link className="text-blue-500" to="/">
          Home
        </Link>
        <Link className="text-blue-500" to="/post">
          Posts
        </Link>
        <Link className="text-blue-500" to="/profile">
          Profile
        </Link>
      </div>

      {/* ✅ Route Definitions */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/post" element={<PostList />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/profile" element={<AuthPage />} />
      </Routes>
    </div>
  );
}

export default App;
