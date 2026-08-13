import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Signup from "./Components/User/Signup.jsx";
import Login from "./Components/User/Login.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./Components/Routers/AppRouter.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
