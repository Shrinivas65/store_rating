import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./ui/App.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Admin from "./pages/Admin.jsx";
import Stores from "./pages/Stores.jsx";
import Owner from "./pages/Owner.jsx";

const router = createBrowserRouter([
  { path: "/", element: <App />,
    children: [
      { path: "/", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/admin", element: <Admin /> },
      { path: "/stores", element: <Stores /> },
      { path: "/owner", element: <Owner /> }
    ]
  }
]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
