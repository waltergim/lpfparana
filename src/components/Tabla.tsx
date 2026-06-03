import { useTabla } from "../hooks/useNoticias";

export const Tabla = () => {
  const { tabla, cargando } = useTabla();

  if (cargando)
    return (
      <p className="text-center text-[#8a7fa0] py-10">Cargando tabla...</p>
    );

  return (
    <div className="flex justify-center py-10">
      <div className="w-full max-w-4xl overflow-x-auto rounded-xl shadow-lg bg-white">
        <table className="min-w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-4 py-3 text-center">#</th>
              <th className="px-4 py-3 text-left">Equipo</th>
              <th className="px-4 py-3 text-center">PJ</th>
              <th className="px-4 py-3 text-center">PG</th>
              <th className="px-4 py-3 text-center">PE</th>
              <th className="px-4 py-3 text-center">PP</th>
              <th className="px-4 py-3 text-center">DG</th>
              <th className="px-4 py-3 text-center">PTS</th>
            </tr>
          </thead>

          <tbody>
            {tabla.map((equipo) => (
              <tr
                key={equipo.puesto}
                className="border-b hover:bg-gray-100 transition-colors">
                <td className="px-4 py-3 text-center">{equipo.puesto}</td>

                <td className="px-4 py-3 font-medium">{equipo.equipo}</td>

                <td className="px-4 py-3 text-center">{equipo.pj}</td>
                <td className="px-4 py-3 text-center">{equipo.pg}</td>
                <td className="px-4 py-3 text-center">{equipo.pe}</td>
                <td className="px-4 py-3 text-center">{equipo.pp}</td>
                <td className="px-4 py-3 text-center">{equipo.dg}</td>

                <td className="px-4 py-3 text-center font-bold text-blue-900">
                  {equipo.pts}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
