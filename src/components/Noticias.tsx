//importo useNoticias

import { useNoticias } from "../hooks/useNoticias";

export const Noticias = () => {
  //

  //uso mi hool
  const { noticias, cargando, error, hayMas, verMas } = useNoticias();

  // si cargando es true ejecuto este codigo
  if (cargando)
    return (
      <p className="text-center text-[#8a7fa0] py-10">Cargando noticias...</p>
    );

  //si error es true ejecuto este codigo
  if (error) return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <>
      <section id="noticias" className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-[#b39ddb] text-2xl font-bold mb-6">
          Últimas Noticias
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* mapeo con maps */}
          {noticias.map((noticia) => (
            <a
              key={noticia.id}
              href={noticia.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a1a2e] border border-[#3a3560] rounded-xl overflow-hidden hover:border-[#b39ddb] transition-all">
              {noticia.featured_image_src && (
                <img
                  src={noticia.featured_image_src}
                  alt={noticia.title.rendered}
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-4">
                <p className="text-xs text-[#8a7fa0] mb-2">
                  {new Date(noticia.date).toLocaleDateString("es-AR")}
                </p>
                <h3
                  className="text-[#e8e0f0] font-semibold text-sm leading-snug"
                  dangerouslySetInnerHTML={{ __html: noticia.title.rendered }}
                />
              </div>
            </a>
          ))}
        </div>

        {/* Botón centrado en la parte inferior - color teal/verde azulado */}
        <div className="flex justify-center mt-8">
          {hayMas && (
            <button
              className="group relative inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-400 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
              onClick={verMas}
              disabled={cargando}>
              {cargando ? "Cargando..." : "Ver más"}
            </button>
          )}
        </div>
      </section>
    </>
  );
};
