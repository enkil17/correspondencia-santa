import { Firestore } from "@google-cloud/firestore";
import type { CartaRegistro } from "./santa";

const COLECCION_CARTAS = "cartas";
const LIMITE_CARTAS_RECIENTES = 20;
const MAX_CARTAS_EN_MEMORIA = 50;

const globalStore = globalThis as typeof globalThis & {
  __correspondenciaSantaCartas?: CartaRegistro[];
  __correspondenciaSantaFirestore?: Firestore;
};

function obtenerListaInterna(): CartaRegistro[] {
  if (!globalStore.__correspondenciaSantaCartas) {
    globalStore.__correspondenciaSantaCartas = [];
  }
  return globalStore.__correspondenciaSantaCartas;
}

function obtenerFirestore(): Firestore {
  if (!globalStore.__correspondenciaSantaFirestore) {
    const projectId = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    globalStore.__correspondenciaSantaFirestore = projectId
      ? new Firestore({ projectId })
      : new Firestore();
  }
  return globalStore.__correspondenciaSantaFirestore;
}

function agregarEnMemoria(registro: CartaRegistro): CartaRegistro {
  const lista = obtenerListaInterna();
  lista.unshift(registro);
  if (lista.length > MAX_CARTAS_EN_MEMORIA) {
    lista.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

function obtenerDeMemoria(limite = LIMITE_CARTAS_RECIENTES): CartaRegistro[] {
  const lista = obtenerListaInterna();
  return lista.slice(0, limite).map((item) => ({ ...item }));
}

/**
 * Guarda una carta en la colección "cartas" de Firestore y en el respaldo en
 * memoria. Si Firestore falla, registra el error y conserva el registro en memoria.
 */
export async function agregarCarta(
  registro: CartaRegistro
): Promise<CartaRegistro> {
  agregarEnMemoria(registro);

  try {
    const db = obtenerFirestore();
    await db.collection(COLECCION_CARTAS).doc(registro.id).set({
      id: registro.id,
      nombre: registro.nombre,
      ciudad: registro.ciudad,
      carta: registro.carta,
      respuesta: registro.respuesta,
      creadaEn: registro.creadaEn,
    });
  } catch (error) {
    console.error(
      "No se pudo guardar la carta en Firestore; se conserva en respaldo en memoria:",
      error
    );
  }

  return registro;
}

/**
 * Lee las cartas recientes desde Firestore ordenadas por `creadaEn` descendente
 * (límite 20). Si Firestore falla, devuelve el respaldo en memoria.
 */
export async function obtenerCartasRecientes(
  limite = LIMITE_CARTAS_RECIENTES
): Promise<CartaRegistro[]> {
  const limiteEfectivo = Math.min(Math.max(1, limite), LIMITE_CARTAS_RECIENTES);

  try {
    const db = obtenerFirestore();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("creadaEn", "desc")
      .limit(limiteEfectivo)
      .get();

    const cartas: CartaRegistro[] = snapshot.docs.map((doc) => {
      const data = doc.data() as Partial<CartaRegistro>;
      return {
        id: typeof data.id === "string" && data.id ? data.id : doc.id,
        nombre:
          typeof data.nombre === "string" && data.nombre
            ? data.nombre
            : "Amigo anónimo",
        ciudad:
          typeof data.ciudad === "string" && data.ciudad
            ? data.ciudad
            : "Polo Norte",
        carta: typeof data.carta === "string" ? data.carta : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        creadaEn:
          typeof data.creadaEn === "string" && data.creadaEn
            ? data.creadaEn
            : new Date().toISOString(),
      };
    });

    if (cartas.length === 0) {
      const respaldoMemoria = obtenerDeMemoria(limiteEfectivo);
      if (respaldoMemoria.length > 0) {
        return respaldoMemoria;
      }
    }

    return cartas;
  } catch (error) {
    console.error(
      "No se pudieron leer las cartas desde Firestore; usando respaldo en memoria:",
      error
    );
    return obtenerDeMemoria(limiteEfectivo);
  }
}
