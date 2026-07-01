import { createBrowserRouter } from "react-router-dom";
import Layout from "../pages/Layout.tsx";
import AllTodos from "../pages/AllTodos.tsx";
import Signup from "../pages/Signup.tsx";
import Login from "../pages/Login.tsx";
import { CreateTodo } from "../components/CreateTodo.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "todos",
        element: <AllTodos />
      },
      {
        path: "todos/create-todo",
        element: <CreateTodo />
      }
    ]
  },
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/login",
    element: <Login />
  }
])