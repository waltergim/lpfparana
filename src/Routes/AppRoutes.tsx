// Importo dependencias
import { Route, Routes } from "react-router-dom";
import { Home } from "../components/Home.tsx";
import { Tabla } from "../components/Tabla.tsx";
import { Navbar } from "../components/Navbar.tsx";
import { Partidos } from "../components/Partidos.tsx";
import { Noticias } from "../components/Noticias.tsx";

export const AppRoutes = () => {
  return (
    <>
      <Navbar />
      {/* Creo las rutas */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tabla" element={<Tabla />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/partidos" element={<Partidos />} />
        <Route path="/fixture" element={<Partidos />} />
      </Routes>
    </>
  );
};
