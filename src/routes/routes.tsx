import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import ReactComponent from "../pages/ReactComponent";
import { myComponents } from "./myComponents";

const ComponentsPage = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 mt-5">
      <h2>Welcome to React Components</h2>
      <p>
        Explore it by clicking{" "}
        <span className="font-bold text-2xl text-rose-700">
          React Components
        </span>{" "}
        in sidebar
      </p>
    </div>
  );
};
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="react-component" element={<ReactComponent />}>
            <Route index element={<ComponentsPage />} />
            {myComponents.map((item) => (
              <Route path={item.path} element={item.element} />
            ))}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
