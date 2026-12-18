import {
  EscenaNavidenaVacia,
  EstampillaRodolfo,
  SelloCircularPoloNorte,
} from "@/components/IlustracionesNavidad";
import type { CartaRegistro } from "@/lib/santa";

interface PostalSantaProps {
  cartaActiva: CartaRegistro | null;
  cargando: boolean;
}

const FIRMA_POR_DEFECTO = "Santa Claus, Polo Norte";

function formatearFechaPostal(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function separarCuerpoYFirma(respuesta: string): {
  cuerpo: string;
  firma: string;
} {
  const lineas = respuesta.trimEnd().split("\n");
  const ultimaLinea = lineas[lineas.length - 1]?.trim() ?? "";

  if (ultimaLinea.toLowerCase().startsWith("santa claus")) {
    return {
      cuerpo: lineas.slice(0, -1).join("\n").trimEnd(),
      firma: ultimaLinea.includes("Polo Norte")
        ? ultimaLinea
        : FIRMA_POR_DEFECTO,
    };
  }

  return {
    cuerpo: respuesta.trimEnd(),
    firma: FIRMA_POR_DEFECTO,
  };
}

export function PostalSanta({ cartaActiva, cargando }: PostalSantaProps) {
  if (cargando) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-carmesi-500/45 bg-red-50/50 p-8 text-center"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dorado-400 bg-white text-3xl shadow-md animate-bounce">
          <span aria-hidden="true">🧝</span>
        </div>
        <p className="font-serif text-xl font-bold text-slate-900">
          Los elfos están entregando tu carta...
        </p>
        <p className="mt-2 max-w-sm text-sm text-slate-700">
          El trineo acaba de despegar rumbo al taller del Polo Norte. En un
          instante recibirás tu postal sellada.
        </p>
      </div>
    );
  }

  if (!cartaActiva) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 text-center sm:p-8">
        <EscenaNavidenaVacia />
        <h3 className="mt-4 font-serif text-xl font-bold text-slate-900">
          Tu postal de Santa aparecerá aquí
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-700">
          Cuando envíes tu carta desde el formulario, Santa la leerá junto a la
          chimenea y te responderá en una postal oficial del Polo Norte.
        </p>
      </div>
    );
  }

  const { cuerpo, firma } = separarCuerpoYFirma(cartaActiva.respuesta);

  return (
    <article
      aria-label="Postal de respuesta de Santa"
      className="borde-correo-aereo-navidad shadow-postal"
    >
      <div className="papel-postal-interior rounded-[8px] border border-slate-200 p-5 sm:p-7">
        {/* Cabecera postal con destino, sello circular POLO NORTE - OFICIAL y estampilla de Rodolfo */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dorado-500/35 pb-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-carmesi-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                Correo Aéreo
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-pino-700">
                Postal Navideña
              </span>
            </div>

            <h3 className="mt-2 font-serif text-xl font-bold text-slate-900 sm:text-2xl">
              Para: {cartaActiva.nombre}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-slate-700">
              Destino: {cartaActiva.ciudad}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SelloCircularPoloNorte />
            <EstampillaRodolfo />
          </div>
        </div>

        {/* Cuerpo manuscrito de la postal */}
        <div className="mt-5 whitespace-pre-line font-manuscrita text-[17px] leading-[1.85] text-slate-900 sm:text-[19px]">
          {cuerpo}
        </div>

        {/* Firma manuscrita destacada en rojo carmesí */}
        <div className="mt-6 flex flex-col items-end">
          <p className="font-manuscrita text-xl font-bold text-carmesi-600 sm:text-2xl">
            {firma}
          </p>
          <span
            aria-hidden="true"
            className="mt-1 h-0.5 w-48 rounded-full bg-gradient-to-r from-transparent via-carmesi-600/70 to-dorado-500/70"
          />
        </div>

        {/* Pie de la postal */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-slate-600">
          <span>Enviada: {formatearFechaPostal(cartaActiva.creadaEn)}</span>
          <span className="font-bold text-pino-700">
            POLO NORTE - OFICIAL ★
          </span>
        </div>
      </div>
    </article>
  );
}
