import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Layout/Root.jsx";
import Error from "./Components/Error/Error.jsx";
import Home from "./Components/Home/Home.jsx";
import AddTask from "./Components/AddTask/AddTask.jsx";
import BrawsTask from "./Components/BrawsTask/BrawsTask.jsx";
import PostTask from "./Components/PostTask/PostTask.jsx";
import Login from "./Components/Login/Login.jsx";
import SignUp from "./Components/SignUp/SignUp.jsx";
import Details from "./Components/Details/Details.jsx";
import AuthProvider from "./Context/AuthProvider.jsx";
import PrivateRoute from "./Routes/PrivateRoute.jsx";
import TaskDetails from "./Components/TaskDetails/TaskDetails.jsx";
import Update from "./Components/Update/Update.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "addTask",
        element: (
          <PrivateRoute>
            <AddTask></AddTask>
          </PrivateRoute>
        ),
      },
      {
        path: "brows",
        Component: BrawsTask,
      },
      {
        path: "myPostedTasks",
        loader: () => fetch("https://cat-free-graphs.vercel.app/addTask"),
        element: (
          <PrivateRoute>
            <PostTask></PostTask>
          </PrivateRoute>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signUp",
        Component: SignUp,
      },
      {
        path:'update/:id',
        loader:({params})=>fetch(`https://cat-free-graphs.vercel.app/addTask/${params.id}`),
        Component:Update
      },
      {
        path: "taskDetail/:id",
        loader: ({params}) => fetch(`https://cat-free-graphs.vercel.app/addTask/${params.id}`),
        Component: TaskDetails,
      },
      {
        path: "brows/:id",
        element: (
          <PrivateRoute>
            <Details></Details>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
