import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Language from "./pages/Language";
import Contact from "./pages/Contact";
import MainLayout from "./layout/MainLayout";
import Loading from "./components/Loading";
import usePageLoading from "./usePageLoading";
import Lession from "./pages/Lession";


function AppRoutes() {
  const loading = usePageLoading(); 

  return (
    <>
      {loading && <Loading />}

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/lession" element={<Lession />} />
          <Route path="/language" element={<Language />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}