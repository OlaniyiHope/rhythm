import { useRoutes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Subscriptions from "./pages/Subscriptions";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Collection from "./pages/Collection";
import Reader from "./pages/Reader";
const routes = [
  {
    Component: Layout,
    children: [
      { path: "", Component: Home },
      { path: "home", Component: Home },
      { path: "login", Component: Auth },
      { path: "register", Component: Auth },
      { path: "editor", Component: Auth },
      { path: "admin", Component: Dashboard },
      { path: "subscribe", Component: Subscriptions },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "poems", Component: Collection },
      { path: "blog", Component: Collection },
      { path: "books", Component: Collection },
      { path: "search", Component: Collection },
      { path: "saved", Component: Collection },
      { path: ":id", Component: Reader },
    ],
  },
];
export default function App() {
  return useRoutes(routes);
}
