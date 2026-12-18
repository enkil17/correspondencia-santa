import type { CartaRegistro } from "@/lib/santa";

interface CartasRecientesProps {
  cartas: CartaRegistro[];
  cargando: boolean;
  onSeleccionarCarta: (carta: CartaRegistro) => void;
  onRecargar: () => void;
}

function formatearHora(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function CartasRecientes({
  cartas,
  cargando,
  onSeleccionarCarta,
  onRecargar,
}: CartasRecientesProps) {
  if (cargando && cartas.length === 0) {
    return (
      <div className="flex min-h-[380px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <p className="text-sm font-medium text-slate-700">
          Abriendo el saco de cartas recientes...
        </p>
      </div>
    );
  }

  if (cartas.length === 0) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-8 text-center">
        <span aria-hidden="true" className="mb-3 text-4xl">
          📬
        </span>
        <h3 className="font-serif text-xl font-bold text-slate-900">
          El buzón aún está esperando cartas
        </h3>
        <p className="mt-2 max-w-sm text-sm text-slate-700">
          Sé la primera persona en enviar una carta al Polo Norte desde el
          panel izquierdo.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-pino-700">
          Últimas {cartas.length}{" "}
          {cartas.length === 1 ? "carta recibida" : "cartas recibidas"}
        </p>
        <button
          type="button"
          onClick={onRecargar}
          disabled={cargando}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm transition hover:border-pino-700 hover:bg-emerald-50 hover:text-pino-800 focus:outline-none focus:ring-2 focus:ring-pino-700/30 disabled:opacity-60"
        >
          {cargando ? "Actualizando..." : "Actualizar"}
        </button>
      </div>

      <ul className="max-h-[460px] space-y-3 overflow-y-auto pr-1">
        {cartas.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm transition hover:border-dorado-500 hover:bg-white"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-base font-bold text-slate-900">
                  {item.nombre}
                </span>
                <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-pino-800">
                  {item.ciudad}
                </span>
              </div>
              <time
                dateTime={item.creadaEn}
                className="text-xs font-medium text-slate-600"
              >
                {formatearHora(item.creadaEn)}
              </time>
            </div>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-700">
              “{item.carta}”
            </p>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => onSeleccionarCarta(item)}
                className="text-xs font-bold text-carmesi-700 underline-offset-4 hover:text-carmesi-800 hover:underline focus:outline-none focus:ring-2 focus:ring-carmesi-500/40"
              >
                Ver postal de Santa →
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
