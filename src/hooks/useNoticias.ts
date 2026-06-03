//improto dependencias 
import { useEffect, useState } from 'react';
import type { Noticias } from '../types/index';
import type {Partido} from "../types/index"
import type { EquipoTabla } from '../types/index';

export const useNoticias = () => {
  const [noticias, setNoticias] = useState<Noticias[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagina, setPagina] = useState(1);
  const [hayMas, setHayMas] = useState(true);

  const POR_PAGINA = 6;

  useEffect(() => {
    setCargando(true);

    fetch(`https://lpfparana.com.ar/inicio/wp-json/wp/v2/posts?per_page=${POR_PAGINA}&page=${pagina}&_embed`)
      .then((res) => {
        // WordPress devuelve el total de páginas en los headers
        const totalPaginas = Number(res.headers.get('X-WP-TotalPages'));
        setHayMas(pagina < totalPaginas);
        return res.json();
      })
      .then((data: Noticias[]) => {
        setNoticias(prev => pagina === 1 ? data : [...prev, ...data]); // acumula noticias
        setCargando(false);
      })
      .catch(() => {
        setError("No se pudieron cargar las noticias");
        setCargando(false);
      });
  }, [pagina]); // se vuelve a ejecutar cuando cambia la página

  const verMas = () => {
    if (!cargando && hayMas) {
      setPagina(prev => prev + 1); // esto dispara el useEffect
    }
  };

  return { noticias, cargando, error, verMas, hayMas };
};




export const useTabla = () => {
// Creo los states
  const [tabla, setTabla] = useState<EquipoTabla[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

// Nuevamente utilizo useffect para consumir una api
  useEffect(() => {
// creo una funcion para poder usar await
    const cargarTabla = async () => {
      try {
        const response = await fetch(
          "https://lpfparana.com.ar/inicio/wp-json/lpf-mam/v1/tabla/1"
        );

        const data = await response.json();

        const parser = new DOMParser();
        const doc = parser.parseFromString(
          data.html,
          "text/html"
        );

// Creo las filas con y con querySelector seleciono todo los tr filas 
        const filas = doc.querySelectorAll("tbody tr");

// creo una variable equipos que va a ser igual a un array que va a ser recorriedo por maps
        const equipos: EquipoTabla[] = Array.from(filas).map((fila) => {
// seleciono las tablas con queryselector
          const td = fila.querySelectorAll("td");
// Devuelvo las tablas con resultados 
          return {
            puesto: td[0]?.textContent?.trim() || "",
            equipo:
            td[1]?.querySelector("span")?.textContent?.trim() || "",
            pj: td[2]?.textContent?.trim() || "",
            pg: td[3]?.textContent?.trim() || "",
            pe: td[4]?.textContent?.trim() || "",
            pp: td[5]?.textContent?.trim() || "",
            gf: td[6]?.textContent?.trim() || "",
            gc: td[7]?.textContent?.trim() || "",
            dg: td[8]?.textContent?.trim() || "",
            pts: td[9]?.textContent?.trim() || "",
          };
        });

// asigno la variable equipos que cree al principio a setTabla
        setTabla(equipos);
      } catch (err) {
        setError("No se pudo cargar la tabla");
      } finally {
        setCargando(false);
      }
    };

    cargarTabla();
  }, []);

  return { tabla, cargando, error };
};


// IDs de los partidos que queremos traer de la API (cada número es un partido)
 const IDS = "106,107,108,109,110,111,112,113,114,115,116,117,118,10,11,12,13,14,15,16,17,18,19,20"

 export const usePartidos = () =>{
// Creo los states
  const [partidos, setPartidos] = useState<Partido[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

// Consumo la api
    useEffect(() => {
    fetch(`https://lpfparana.com.ar/inicio/wp-json/lpf-mam/v1/partidos?ids=${IDS}`)
      .then(res => res.json())
      .then(data => {
        setPartidos(data.matches)
        setCargando(false)
      })
      .catch(() => {
        setError("No se pudieron cargar los partidos")
        setCargando(false)
      })
  }, [])

  return { partidos, cargando, error }
 }

