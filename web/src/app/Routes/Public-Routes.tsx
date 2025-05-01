import Home from "../Public/Home/page";
import About from "../Public/About/page";
import Faq from "../Public/Faq/page";
import Pricing from "../Public/Pricing/page";
import Login from "../Public/Login/page";
import SignUp from "../Public/SignUp/page";
import Features from "../Public/Features/page";

const Public = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/Features",
    element: <Features />,
  },
  {
    path: "/About",
    element: <About />,
  },
  {
    path: "/Faq",
    element: <Faq />,
  },
  {
    path: "/Pricing",
    element: <Pricing />,
  },
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/SignUp",
    element: <SignUp />,
  },
];

export default Public;
