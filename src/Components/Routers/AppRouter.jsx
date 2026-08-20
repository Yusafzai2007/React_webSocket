import { createBrowserRouter } from "react-router-dom";
import Signup from "../User/Signup.jsx";
import Login from "../User/Login.jsx";
import Otp from "../OTP/otp.jsx";
import Sidebar_users from "../Sidebar/Sidebar_users.jsx";
import UserMessages from "../Sidebar/userMessages.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/otp",
    element: <Otp />,
  },

  {
    path: "/Sidebar_users",
    element: <Sidebar_users />,
    children: [
      {
        path: "users_mess/:id",
        element: <UserMessages />,
      },
    ],
  },
]);

export default router;
