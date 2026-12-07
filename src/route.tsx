import { createBrowserRouter } from "react-router";
import App from "./App";
import { Hello } from "./pages/Hello";

export const route = createBrowserRouter([
  { path: "/", Component: App },
  { path: "/hello", Component: Hello },
]);
