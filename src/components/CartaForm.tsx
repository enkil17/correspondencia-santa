"use client";

import type { FormEvent } from "react";
import { MAX_CARTA_LENGTH, MAX_CIUDAD_LENGTH, MAX_NOMBRE_LENGTH } from "@/lib/santa";

export interface SugerenciaCarta {
  etiqueta: string;
  texto: string;
}

const SUGERENCIAS_RAPIDAS: SugerenciaCarta[] = [
  {
    etiqueta: "Agradecer este año",
    texto:
      "Querido Santa, este año quiero agradecer por mi familia, mis amigos y todos los momentos bonitos que vivimos juntos. ",
  },
  {
    etiqueta: "Deseos para mi familia",
    texto:
      "Para esta Navidad deseo mucha salud, paz y alegría para todas las personas que quiero. ",
  },
  {
    etiqueta: "Un regalo especial",
    texto:
      "Si queda espacio en tu trineo, me haría mucha ilusión recibir un detalle especial para compartir en casa. ",
  },
  {
    etiqueta: "Saludo a los elfos y Rodolfo",
    texto:
      "Mándales un abrazo enorme a los elfos del taller y a Rodolfo por guiar el trineo en Nochebuena. ",
  },
];

interface CartaFormProps {
  nombre: string;
  ciudad: string;
  carta: string;
  enviando: boolean;
  error: string | null;
  onChangeNombre: (valor: string) => void;
  onChangeCiudad: (valor: string) => void;
  onChangeCarta: (valor: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CartaForm({
  nombre,
  ciudad,
  carta,
  enviando,
  error,
  onChangeNombre,
  onChangeCiudad,
  onChangeCarta,
  onSubmit,
}: CartaFormProps) {
  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;

  function aplicarSugerencia(textoSugerido: string) {
    const base = carta.trim();
    const combinado = base ? `${base} ${textoSugerido}` : textoSugerido;
    onChangeCarta(combinado.slice(0, MAX_CARTA_LENGTH));
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-tarjeta"
    >
      <div className="franja-baston" aria-hidden="true" />

      <div className="p-5 sm:p-7">
        <div className="mb-5 border-b border-slate-200 pb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-carmesi-600/30 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-carmesi-700">
            <span aria-hidden="true">✉️</span> Escritorio de Navidad
          </span>
          <h2
            id="titulo-formulario"
            className="mt-2 font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            Escribe tu carta
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Completa tus datos y envía tu mensaje directo al taller del Polo Norte.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="campo-nombre"
                className="mb-1.5 block text-sm font-bold text-slate-900"
              >
                Tu nombre
              </label>
              <input
                id="campo-nombre"
                name="nombre"
                type="text"
                required
                maxLength={MAX_NOMBRE_LENGTH}
                value={nombre}
                onChange={(e) => onChangeNombre(e.target.value)}
                disabled={enviando}
                placeholder="Ej. Sofía Martínez"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder-slate-500 shadow-sm transition focus:border-carmesi-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-carmesi-500/25 disabled:cursor-not-allowed disabled:opacity-65"
              />
            </div>

            <div>
              <label
                htmlFor="campo-ciudad"
                className="mb-1.5 block text-sm font-bold text-slate-900"
              >
                Tu ciudad
              </label>
              <input
                id="campo-ciudad"
                name="ciudad"
                type="text"
                required
                maxLength={MAX_CIUDAD_LENGTH}
                value={ciudad}
                onChange={(e) => onChangeCiudad(e.target.value)}
                disabled={enviando}
                placeholder="Ej. Monterrey"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder-slate-500 shadow-sm transition focus:border-carmesi-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-carmesi-500/25 disabled:cursor-not-allowed disabled:opacity-65"
              />
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-pino-700">
              Sugerencias rápidas para inspirarte
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGERENCIAS_RAPIDAS.map((sugerencia, index) => {
                const esVerde = index % 2 === 0;
                return (
                  <button
                    key={sugerencia.etiqueta}
                    type="button"
                    disabled={enviando || carta.length >= MAX_CARTA_LENGTH}
                    onClick={() => aplicarSugerencia(sugerencia.texto)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold shadow-sm transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                      esVerde
                        ? "border border-[#166534] bg-[#15803D] text-white hover:bg-[#166534] focus:ring-[#15803D]/40"
                        : "border border-red-300 bg-red-100 text-red-900 hover:bg-red-200 focus:ring-red-400/50"
                    }`}
                  >
                    + {sugerencia.etiqueta}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="campo-carta"
                className="block text-sm font-bold text-slate-900"
              >
                Tu carta para Santa
              </label>
              <span
                className={`text-xs font-bold ${
                  caracteresRestantes <= 40
                    ? "text-carmesi-700"
                    : "text-slate-600"
                }`}
                aria-live="polite"
              >
                {carta.length} / {MAX_CARTA_LENGTH}
              </span>
            </div>
            <textarea
              id="campo-carta"
              name="carta"
              required
              rows={5}
              maxLength={MAX_CARTA_LENGTH}
              value={carta}
              onChange={(e) => onChangeCarta(e.target.value)}
              disabled={enviando}
              placeholder="Cuéntale a Santa cómo te fue este año, qué agradeces o qué deseos tienes para estas fiestas..."
              className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-base leading-relaxed text-slate-900 placeholder-slate-500 shadow-sm transition focus:border-carmesi-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-carmesi-500/25 disabled:cursor-not-allowed disabled:opacity-65"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-carmesi-800"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dorado-400 bg-gradient-to-r from-[#EF4444] via-[#DC2626] to-[#B91C1C] px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:brightness-110 hover:shadow-[0_0_24px_rgba(239,68,68,0.5)] focus:outline-none focus:ring-4 focus:ring-dorado-400/50 active:translate-y-px disabled:cursor-wait disabled:opacity-75"
          >
            <span aria-hidden="true">🛷</span>
            <span>
              {enviando ? "Enviando al Polo Norte..." : "Enviar carta al Polo Norte"}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
