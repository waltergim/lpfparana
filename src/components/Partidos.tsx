import { usePartidos } from "../hooks/useNoticias";
import { parsePartidoHtml } from "../utils/parsePartido";

export const Partidos = () => {
  //uso mi hook
  const { partidos, cargando, error } = usePartidos();

  //si cargando es true ejecuto el codigo
  if (cargando)
    return (
      <p className="text-center text-[#8a7fa0] py-10">Cargando partidos...</p>
    );

  //si error es true ejecuto el codigo
  if (error) return <p className="text-center text-red-500 py-10">{error}</p>;

  //filtro los partidos por jugados y no jugados
  const programados = partidos.filter((p) => p.estado === "programado");
  const finalizados = partidos.filter((p) => p.estado === "finalizado");

  return (
    <section id="fixture" className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-[#b39ddb] text-2xl font-bold mb-6">Fixture</h2>

      {programados.length > 0 && (
        <>
          <h3 className="text-[#8a7fa0] text-sm font-semibold uppercase mb-3">
            Próximos partidos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {programados.map((p) => (
              <TarjetaPartido key={p.id} partido={p} />
            ))}
          </div>
        </>
      )}

      <h3 className="text-[#8a7fa0] text-sm font-semibold uppercase mb-3">
        Resultados
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {finalizados.map((p) => (
          <TarjetaPartido key={p.id} partido={p} />
        ))}
      </div>
    </section>
  );
};

const TarjetaPartido = ({ partido }: { partido: any }) => {
  const { local, visitante, fecha, cancha, categoria } = parsePartidoHtml(
    partido.html,
  );
  const jugado = partido.estado === "finalizado";

  return (
    <div className="bg-[#1a1a2e] border border-[#3a3560] rounded-xl p-4 hover:border-[#b39ddb] transition-all">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[#8a7fa0] text-xs">{categoria}</span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            jugado
              ? "bg-[#2a2050] text-[#b39ddb]"
              : "bg-[#1e3a1e] text-green-400"
          }`}>
          {partido.estado_label}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col items-center gap-1 flex-1">
          <img
            src={local.escudo}
            alt={local.nombre}
            className="w-10 h-10 object-contain"
          />
          <span className="text-[#e8e0f0] text-xs text-center font-medium">
            {local.nombre}
          </span>
        </div>

        <div className="text-center px-2">
          {jugado ? (
            <span className="text-[#e8e0f0] text-xl font-bold">
              {partido.goles_local} - {partido.goles_visitante}
            </span>
          ) : (
            <span className="text-[#8a7fa0] text-sm font-semibold">VS</span>
          )}
          <p className="text-[#8a7fa0] text-xs mt-1">{fecha}</p>
        </div>

        <div className="flex flex-col items-center gap-1 flex-1">
          <img
            src={visitante.escudo}
            alt={visitante.nombre}
            className="w-10 h-10 object-contain"
          />
          <span className="text-[#e8e0f0] text-xs text-center font-medium">
            {visitante.nombre}
          </span>
        </div>
      </div>

      {cancha && (
        <p className="text-[#8a7fa0] text-xs text-center mt-3">📍 {cancha}</p>
      )}
    </div>
  );
};
