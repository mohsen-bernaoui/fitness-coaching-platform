import Home from "../Public/Home/page";
import Login from "../Public/Login/page";
import SignUp from "../Public/SignUp/page";

const Public = [
  { path: "/", element: <Home /> },
  { path: "/Login", element: <Login /> },
  { path: "/SignUp", element: <SignUp /> },
];

export default Public;
