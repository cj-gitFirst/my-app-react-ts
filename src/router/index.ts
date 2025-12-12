import { createBrowserRouter } from "react-router";
import App from '../App'
import Home from '../views/home/index'

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "/home",
        Component: Home,
      },
    ],
  },
]);
export default router;
