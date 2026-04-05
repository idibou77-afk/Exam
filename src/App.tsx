import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/abou';
import Blog from './pages/blog';
import Contagkts from './pages/contacts';
import Service from './pages/service';
import Location from "./pages/location";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Location />,
      children: [
        { path: "/", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "blog", element: <Blog /> },
        { path: "contacts", element: <Contagkts /> },
        { path: "service", element: <Service /> },
        
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;