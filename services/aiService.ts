import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateTheoreticalFoundation = async (
  depthX: number,
  ageT: number
): Promise<string> => {
  try {
    const prompt = `
      Você é um especialista em Patologia das Construções.
      Escreva uma seção de "Fundamentação Teórica" para um laudo técnico sobre Carbonatação.
      
      Dados do caso específico:
      - Profundidade de carbonatação atual: ${depthX} mm
      - Idade da estrutura: ${ageT} anos
      
      Instruções:
      1. Explique brevemente (máximo 3 frases) o processo físico-químico da carbonatação (reação do CO2 com Ca(OH)2, redução de pH, despassivação).
      2. Mencione que o Modelo de Tuutti está sendo usado para as previsões.
      3. Seja extremamente técnico e formal.
      4. Não use Markdown complexo, apenas texto corrido e parágrafos.
      5. Responda em Português do Brasil.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for faster simple text
      }
    });

    return response.text || "Não foi possível gerar a fundamentação teórica no momento.";
  } catch (error) {
    console.error("Error generating AI content:", error);
    return "Nota: O serviço de geração de texto por IA está indisponível. A fundamentação teórica padrão aplica-se: A carbonatação é um processo físico-químico onde o CO2 difunde-se nos poros do concreto, reagindo com compostos hidratados (principalmente hidróxido de cálcio), resultando na redução do pH da solução dos poros para valores inferiores a 9, o que despassiva as armaduras, permitindo o início da corrosão caso haja umidade e oxigênio suficientes. O Modelo de Tuutti é utilizado para extrapolar a profundidade de carbonatação em função do tempo.";
  }
};