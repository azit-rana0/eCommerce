import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Contacts from "./pages/Contacts";
import HomeLayout from "./components/HomeLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import RestrictedRoute from "./components/RestrictedRoute";
import { useEffect } from "react";
import axiosInstance from "./utils/axios";
import { useDispatch } from "react-redux";
import { setUser } from "./store/slices/userSlice";

function App() {
  const dispatch = useDispatch();

  // ✅ Fetch user data only if token exists
  const fetchData = async () => {
    const token = localStorage.getItem("token"); // Get token from localStorage

    // If token is not present, skip API call
    if (!token) {
      console.log("No token found. Skipping auth check.");
      return;
    }

    try {
      // Call auth API with Authorization header
      const response = await axiosInstance.get("/api/v1/auth", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // If user data is returned, store it in Redux state
      if (response.data.user) {
        dispatch(setUser(response.data.user));
      }
    } catch (err) {
      // Handle error if token is invalid or API fails
      console.log("Auth fetch error:", err.message);
    }
  };

  // ✅ Call fetchData on component mount (app load)
  useEffect(() => {
    fetchData();
  }, []);

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/settings",
          element: (
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          ),
        },
        {
          path: "/contacts",
          element: <Contacts />,
        },
      ],
    },
    {
      path: "/login",
      element: (
        <RestrictedRoute>
          <Login />
        </RestrictedRoute>
      ),
    },
    {
      path: "/signup",
      element: (
        <RestrictedRoute>
          <Signup />
        </RestrictedRoute>
      ),
    },
  ]);
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <RouterProvider router={routes} />
    </div>
  );
}

export default App;
