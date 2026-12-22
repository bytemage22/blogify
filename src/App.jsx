import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './components/styles/general.css';
import ProtectedRoute from "./components/ProtectedRoute";

// layouts
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import AuthLayout from "./layouts/AuthLayout";

// public pages
import Home from "./pages/public/Home/Home";
import Posts from "./pages/public/Posts/Posts";
import PostDetail from "./pages/public/PostDetail/PostDetail";

// auth pages
import Login from "./pages/auth/Login";

// admin pages
import Dashboard from "./pages/admin/Dashboard/Dashboard";
import CreatePost from "./pages/admin/CreatePost/CreatePost";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "posts",
        element: <Posts />
      },
      {
        path: "/posts/:id",
        element: <PostDetail />
      },
    ]
  },

  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "create",
        element: <CreatePost />
      },
    ]
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App; 
