
import { GoogleGenAI, Type } from "@google/genai";
import type { Tender, TenderAnalysis } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    // This is a fallback for development and will not be used in the production environment.
    console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema: any = {
    type: Type.OBJECT,
    properties: {
        informacionGeneral: {
            type: Type.OBJECT,
            properties: {
                resumen: { type: Type.STRING, description: "Un resumen conciso y claro de la licitación en un párrafo." },
                objetoContrato: { type: Type.STRING, description: "Descripción detallada del objeto del contrato." },
                valorEstimado: { type: Type.STRING, description: "El valor estimado del contrato, incluyendo el símbolo del Euro." },
                tipoContrato: { type: Type.STRING, description: "El tipo de contrato (ej. Obras, Servicios, Suministros)." },
            }
        },
        requisitosSolvencia: {
            type: Type.OBJECT,
            properties: {
                economica: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Lista de los requisitos de solvencia económica y financiera."
                },
                tecnica: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Lista de los requisitos de solvencia técnica y profesional."
                }
            }
        },
        criteriosAdjudicacion: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    criterio: { type: Type.STRING, description: "Descripción del criterio de adjudicación." },
                    ponderacion: { type: Type.STRING, description: "Ponderación o puntuación del criterio (ej. '40 puntos', '25%')." }
                }
            },
            description: "Lista de los criterios de adjudicación y su peso."
        },
        prescripcionesTecnicas: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Resumen de las 3-5 prescripciones técnicas más importantes del contrato."
        },
        fechasClave: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    evento: { type: Type.STRING, description: "El hito o evento clave (ej. 'Presentación de ofertas')." },
                    fecha: { type: Type.STRING, description: "La fecha correspondiente al evento." }
                }
            },
            description: "Lista de las fechas más importantes del procedimiento."
        }
    }
};

export const analyzeTender = async (tender: Tender): Promise<TenderAnalysis> => {
  const prompt = `
    Eres un experto analista de licitaciones públicas en España. Tu tarea es analizar la información de la siguiente licitación y generar un resumen estructurado en formato JSON. Extrae y sintetiza la información clave de manera clara y profesional.

    **Información de la Licitación:**
    - **Título:** ${tender.title}
    - **Código de Expediente:** ${tender.expediente}
    - **Enlace a la Publicación:** ${tender.enlace}
    - **Órgano de Contratación:** ${tender.contractingBody}
    - **Importe Base de Licitación:** ${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(tender.baseAmount)}
    - **Fecha Límite para Presentación:** ${tender.deadline}
    - **Descripción General:** ${tender.description}
    - **Códigos CPV:** ${tender.cpvCodes.join(', ')}
    - **Fechas Clave Conocidas:** ${tender.keyDates.map(kd => `${kd.event}: ${kd.date}`).join('; ')}

    Por favor, genera un análisis JSON que se ajuste al esquema proporcionado. Infiere los detalles específicos a partir de la descripción. Por ejemplo, si la descripción habla de "construcción", el tipo de contrato es "Obras". Si menciona "consultoría" o "mantenimiento", es "Servicios". Si es sobre "adquisición de equipos", es "Suministros". Sé realista y coherente con los datos proporcionados.
    
    El análisis debe contener los siguientes apartados:
    1.  **Información General:** Resumen, objeto del contrato, valor estimado (usa el importe base) y tipo de contrato.
    2.  **Requisitos de Solvencia:** Infiere 2-3 requisitos típicos para la solvencia económica (ej: 'Volumen anual de negocios mínimo de X €') y técnica (ej: 'Experiencia en trabajos similares', 'Certificados de calidad').
    3.  **Criterios de Adjudicación:** Infiere una lista de criterios comunes y su ponderación (ej: 'Oferta económica', 'Calidad técnica de la propuesta', 'Plazo de ejecución'). La suma de ponderaciones debe ser coherente.
    4.  **Prescripciones Técnicas:** Extrae o infiere 3-5 especificaciones técnicas clave del objeto del contrato.
    5.  **Fechas Clave:** Usa las fechas clave conocidas y añade otras que puedas inferir de forma lógica (ej. 'Apertura de ofertas'). La fecha límite ya está dada.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as TenderAnalysis;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze tender with Gemini API.");
  }
};
