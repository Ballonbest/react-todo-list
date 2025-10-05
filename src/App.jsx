import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";

import MainLayout from "./layout/MainLayout";
import Homepage from "./pages/Homepage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Homepage />} />
        <Route path="/about" element={ <AboutPage/> }/>
        <Route path="*" element={ <NotFoundPage/> }/>
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
