import { createBrowserRouter } from "react-router-dom";
import Signup from "../User/Signup.jsx";
import Login from "../User/Login.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default router;
