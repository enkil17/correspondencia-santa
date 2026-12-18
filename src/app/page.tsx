"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CartaForm } from "@/components/CartaForm";
import { CartasRecientes } from "@/components/CartasRecientes";
import {
  GuirnaldaLuces,
  IlustracionEncabezadoSanta,
} from "@/components/IlustracionesNavidad";
import { NieveFondo } from "@/components/NieveFondo";
import { PostalSanta } from "@/components/PostalSanta";
import { MAX_CARTA_LENGTH, type CartaRegistro } from "@/lib/santa";

type PestanaBuzon = "postal" | "recientes";

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [errorForm, setErrorForm] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [cartaActiva, setCartaActiva] = useState<CartaRegistro | null>(null);

  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const response = await fetch("/api/carta", { cache: "no-store" });
      if (!response.ok) return;
      const data = (await response.json()) as { cartas?: CartaRegistro[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Si falla silenciosamente al inicio, el usuario aún puede usar el botón Actualizar
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  async function manejarEnvio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorForm(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorForm(
        "Por favor completa los tres campos: Tu nombre, Tu ciudad y Tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setErrorForm(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const response = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await response.json()) as {
        carta?: CartaRegistro;
        error?: string;
      };

      if (!response.ok || !data.carta) {
        setErrorForm(
          data.error ?? "No pudimos entregar tu carta. Intenta nuevamente."
        );
        return;
      }

      setCartaActiva(data.carta);
      setCartasRecientes((prev) => [data.carta!, ...prev]);
      setCarta("");
    } catch {
      setErrorForm(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  function seleccionarCartaReciente(registro: CartaRegistro) {
    setCartaActiva(registro);
    setPestanaActiva("postal");
  }

  return (
    <div className="relative min-h-screen pb-10">
      <NieveFondo />
      <GuirnaldaLuces />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-2 sm:px-6 lg:px-8 lg:pt-4">
        {/* Encabezado festivo de Nochebuena */}
        <header className="mb-8 text-center">
          <IlustracionEncabezadoSanta />

          <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-dorado-400/60 bg-noche-800/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-dorado-200 shadow-sm">
            <span aria-hidden="true">✨</span> Servicio Postal del Polo Norte
          </div>

          <h1 className="titulo-resplandor-dorado mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
            La Correspondencia de Santa
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
            Redacta tu carta navideña, envíala con ayuda de los elfos y recibe
            al instante una postal festiva directo desde el taller de Santa.
          </p>
        </header>

        {/* Diseño en dos paneles */}
        <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <CartaForm
              nombre={nombre}
              ciudad={ciudad}
              carta={carta}
              enviando={enviando}
              error={errorForm}
              onChangeNombre={setNombre}
              onChangeCiudad={setCiudad}
              onChangeCarta={setCarta}
              onSubmit={manejarEnvio}
            />
          </div>

          <section
            aria-labelledby="titulo-buzon"
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-tarjeta lg:col-span-7"
          >
            <div className="franja-baston" aria-hidden="true" />

            <div className="p-5 sm:p-7">
              <div className="mb-5 flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-pino-700/30 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pino-800">
                    <span aria-hidden="true">📮</span> Buzón Navideño
                  </span>
                  <h2
                    id="titulo-buzon"
                    className="mt-2 font-serif text-2xl font-bold text-slate-900"
                  >
                    Buzón Postal
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Vistas del buzón postal"
                  className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={pestanaActiva === "postal"}
                    onClick={() => setPestanaActiva("postal")}
                    className={`rounded-lg px-4 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-carmesi-500/40 ${
                      pestanaActiva === "postal"
                        ? "bg-noche-800 text-white shadow-sm"
                        : "text-slate-700 hover:bg-white hover:text-slate-900"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={pestanaActiva === "recientes"}
                    onClick={() => {
                      setPestanaActiva("recientes");
                      void cargarCartasRecientes();
                    }}
                    className={`rounded-lg px-4 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-carmesi-500/40 ${
                      pestanaActiva === "recientes"
                        ? "bg-noche-800 text-white shadow-sm"
                        : "text-slate-700 hover:bg-white hover:text-slate-900"
                    }`}
                  >
                    Cartas recientes
                    {cartasRecientes.length > 0 && (
                      <span
                        className={`ml-2 inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs ${
                          pestanaActiva === "recientes"
                            ? "bg-carmesi-600 text-white"
                            : "bg-red-100 text-carmesi-800"
                        }`}
                      >
                        {cartasRecientes.length}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {pestanaActiva === "postal" ? (
                <PostalSanta cartaActiva={cartaActiva} cargando={enviando} />
              ) : (
                <CartasRecientes
                  cartas={cartasRecientes}
                  cargando={cargandoRecientes}
                  onSeleccionarCarta={seleccionarCartaReciente}
                  onRecargar={() => void cargarCartasRecientes()}
                />
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
