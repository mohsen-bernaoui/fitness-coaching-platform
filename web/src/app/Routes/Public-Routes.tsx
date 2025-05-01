import Home from "../Public/Home/page";
import About from "../Public/About/page";
import Faq from "../Public/Faq/page";
import Pricing from "../Public/Pricing/page";

const Public = [
  {
    path: "/",
    element: <Home />,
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
];

export default Public;
