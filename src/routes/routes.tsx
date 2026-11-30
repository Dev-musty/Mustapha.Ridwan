import { Navigate, createBrowserRouter } from "react-router-dom";
import Root from "./Root.tsx";
import Home from "../pages/Home.tsx";
import Experience from "../pages/Experience.tsx";
import Projects from "../pages/Projects.tsx";
import ProjectDetail from "../pages/ProjectDetail.tsx";
import Skills from "../pages/Skills.tsx";
import ResumeRedirect from "./ResumeRedirect.tsx";

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/experience", element: <Experience /> },
      { path: "/projects", element: <Projects /> },
      { path: "/projects/:slug", element: <ProjectDetail /> },
      { path: "/skills", element: <Skills /> },
      // On Render, /resume is rewritten to /resume.pdf before the app loads.
      // This route only runs locally (npm run dev) as a fallback.
      { path: "/resume", element: <ResumeRedirect /> },
      // Old V1 routes
      { path: "/about", element: <Navigate to="/" replace /> },
      { path: "/project", element: <Navigate to="/projects" replace /> },
      { path: "/contact", element: <Navigate to="/" replace /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
