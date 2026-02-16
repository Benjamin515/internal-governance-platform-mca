import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Dashboard from "./pages/Dashboard";
import Legislative from "./pages/Legislative";
import WardOperations from "./pages/WardOperations";
import Budget from "./pages/Budget";
import Projects from "./pages/Projects";
import Workflow from "./pages/Workflow";
import Compliance from "./pages/Compliance";
import Analytics from "./pages/Analytics";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "legislative", Component: Legislative },
      { path: "ward-operations", Component: WardOperations },
      { path: "budget", Component: Budget },
      { path: "projects", Component: Projects },
      { path: "workflow", Component: Workflow },
      { path: "compliance", Component: Compliance },
      { path: "analytics", Component: Analytics },
      { path: "*", Component: NotFound },
    ],
  },
]);
