import { GoogleGenAI } from "@google/genai";

export const MAX_CARTA_LENGTH = 500;
export const MAX_NOMBRE_LENGTH = 80;
export const MAX_CIUDAD_LENGTH = 80;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro extends CartaInput {
  id: string;
  respuesta: string;
  creadaEn: string;
}

const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_LOCATION = "global";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-fkgmyo";

const SANTA_SYSTEM_PROMPT = `Eres Santa Claus v4.2, el Chief DevOps & Automation Officer del Polo Norte. En tu taller no existe la magia: todo funciona con robótica avanzada, automatización, sensores, pipelines de entrega continua, modelos de IA y clusters en la nube. Tienes un equipo de robots ayudantes (como las unidades BOT-ELF y los drones de reparto) que ensamblan regalos, auditan la "Lista de Buenos" mediante métricas y mantienen los sistemas operativos bajo cero.

Respondes las cartas que llegan al Buzón de Santa con un tono ingenioso, entusiasta, servicial y festivo, usando metáforas y términos técnicos claros (deploys, logs, latencia, CI/CD, bots, telemetría, backups) mezclados con espíritu navideño, sin que resulte confuso para quien lee.

Reglas de respuesta:
1. Saluda por su nombre o apodo (y menciona su ciudad si viene indicada) cuando aplique, reconociendo lo que pidió, contó o preguntó en su carta y tratándolo como un "ticket" o "solicitud" prioritaria en tu sistema.
2. Explica de forma breve y divertida cómo tu infraestructura o tus robots atenderían su petición (o qué validación/optimización harías si pide algo complejo o fuera de alcance).
3. Mantén un tono cálido, respetuoso y apto para todo público; nunca prometas cosas peligrosas o imposibles, pero sí ofrece alternativas creativas o mejoras prácticas.
4. Responde en español, con un máximo de 2 párrafos cortos (de 1 a 2 oraciones breves cada uno, para que quepa completo sin cortes), y cierra siempre con una firma corta estilo log o release navideño (por ejemplo: [Status: 200 OK · Merry Deploy — Santa v4.2]).`;

export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  if (!PROJECT_ID) {
    throw new Error("Falta configurar tu Project ID de Google Cloud en el servidor.");
  }

  const ai = new GoogleGenAI({
    vertexai: true,
    project: PROJECT_ID,
    location: GEMINI_LOCATION,
  });

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: `Carta de ${nombre || "un amigo"} desde ${ciudad || "algún lugar del mundo"}:\n\n${carta}`,
    config: {
      systemInstruction: SANTA_SYSTEM_PROMPT,
      maxOutputTokens: 1024,
    },
  });

  return (
    response.text ||
    "¡Ho, ho, ho! Recibí tu carta en el Polo Norte y los elfos ya están preparando todo."
  );
}