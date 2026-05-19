import React from "react";
import Home from "../pages/Home/Home.js";
import NotFound from "../pages/PageNotFound/NotFound.js";
import { Link, Routes, Route } from "react-router";
import BlogsLayout from "../pages/BlogsLayout/BlogsLayout.js";
import Blogs from "../pages/Blogs/Blogs.js";
import BlogDetail from "../pages/BlogDetail/BlogDetail.js";
import NewBlog from "../pages/NewBlog/NewBlog.js";
import Login from "../pages/Login/Login.js";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute.js";
import LogoutButton from "../components/LogoutButton/LogoutButton.js";

function AppRouter({ user, setUser }) {
  return (
    <div>
      <nav className="app-nav">
        <Link to="/">Home</Link>
        <Link to="/blogs">Blog</Link>
        {user && <Link to="/newblog">New Blog</Link>}
        {user ? (
          <LogoutButton setUser={setUser} />
        ) : (
          <Link to="/login">Đăng nhập</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<BlogsLayout />}>
          <Route index element={<Blogs />} />
          <Route
            path=":slug"
            element={
              <ProtectedRoute user={user}>
                <BlogDetail />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/newblog"
          element={
            <ProtectedRoute user={user}>
              <NewBlog />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default AppRouter;
