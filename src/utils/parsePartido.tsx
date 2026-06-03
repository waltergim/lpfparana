// creo una funcion para parsear el html que recibe el mismo con parametro

export const parsePartidoHtml = (html: string) => {
  // tarnsforma el html en un elemento dom
  const parser = new DOMParser();
  //parseFromString toma ese string y lo convierte en un documento HTML.
  const doc = parser.parseFromString(html, "text/html");

  // seleciono todo lo que tenga la siguiente clases lpf
  const equipos = doc.querySelectorAll(".lpf-team");

  // seleciono los equipos y las imagenes
  const local = {
    nombre: equipos[0]?.querySelector("span")?.textContent?.trim() ?? "",
    escudo: equipos[0]?.querySelector("img")?.src ?? "",
  };

  // seleciono los equipos y las imganes
  const visitante = {
    nombre: equipos[1]?.querySelector("span")?.textContent?.trim() ?? "",
    escudo: equipos[1]?.querySelector("img")?.src ?? "",
  };

  // seleciono las fechas y categorias, con trim elimino los espacios en blanco
  const footer = doc.querySelectorAll(".lpf-match-footer span");
  const fecha = footer[0]?.textContent?.trim() ?? "";
  const cancha = footer[1]?.textContent?.trim() ?? "";
  const categoria =
    doc.querySelector(".lpf-match-meta span")?.textContent?.trim() ?? "";

  return { local, visitante, fecha, cancha, categoria };
};
