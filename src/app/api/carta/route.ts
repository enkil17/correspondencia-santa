import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import {
  generarRespuesta,
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_NOMBRE_LENGTH,
  type CartaRegistro,
} from "@/lib/santa";
import { agregarCarta, obtenerCartasRecientes } from "@/lib/store";

export const dynamic = "force-dynamic";

interface CartaPayload {
  nombre?: unknown;
  ciudad?: unknown;
  carta?: unknown;
}

function normalizarCampoTexto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export async function GET() {
  try {
    const cartas = await obtenerCartasRecientes();
    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error inesperado en GET /api/carta:", error);
    return NextResponse.json({ cartas: [] }, { status: 200 });
  }
}

export async function POST(request: Request) {
  let body: CartaPayload;

  try {
    body = (await request.json()) as CartaPayload;
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  const nombre = normalizarCampoTexto(body.nombre);
  const ciudad = normalizarCampoTexto(body.ciudad);
  const carta = normalizarCampoTexto(body.carta);

  if (!carta) {
    return NextResponse.json(
      { error: "Por favor escribe algo en tu carta antes de enviarla al Polo Norte." },
      { status: 400 }
    );
  }

  if (nombre.length > MAX_NOMBRE_LENGTH) {
    return NextResponse.json(
      { error: `El nombre no puede superar los ${MAX_NOMBRE_LENGTH} caracteres.` },
      { status: 400 }
    );
  }

  if (ciudad.length > MAX_CIUDAD_LENGTH) {
    return NextResponse.json(
      { error: `La ciudad no puede superar los ${MAX_CIUDAD_LENGTH} caracteres.` },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      { error: `La carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.` },
      { status: 400 }
    );
  }

  try {
    const respuesta = await generarRespuesta({ nombre, ciudad, carta });

    const registro: CartaRegistro = {
      id: randomUUID(),
      nombre: nombre || "Amigo anónimo",
      ciudad: ciudad || "Polo Norte",
      carta,
      respuesta,
      creadaEn: new Date().toISOString(),
    };

    await agregarCarta(registro);
    const cartas = await obtenerCartasRecientes();

    return NextResponse.json(
      {
        carta: registro,
        respuesta: registro.respuesta,
        cartas,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error generando respuesta de Santa:", error);
    return NextResponse.json(
      {
        error:
          "Santa está alimentando a los renos en este momento, intenta de nuevo en unos segundos.",
      },
      { status: 500 }
    );
  }
}
