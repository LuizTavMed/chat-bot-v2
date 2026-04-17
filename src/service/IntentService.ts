import { GoogleGenerativeAI } from "@google/generative-ai"

export type Intent = | 'SAUDACAO' | 'ERRO_502' | 'PROBLEMA_INTERFACE' | 'VPN' | 'ERRO_408' | 'EDITAR_BO' | 'ERRO_ENCAMINHAMENTO' | 'ERRO_VISUAL_DP' | 'LOGIN' | 'FORA_ESCOPO' | 'TRANSBORDO' | 'AGRADECIMENTO'

export class IntentService {
    private genAI: GoogleGenerativeAI

    constructor() {
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
    }

    async classify(text: string): Promise<Intent> {
        const model = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

        const prompt = `Classifique a inteção.
        Responda apenas com UMA dessas opções: SAUDACAO, ERRO_502, PROBLEMAS_INTERFACE, VPN, ERRO_408, EDITAR_BO, ERRO_ENCAMINHAMENTO, ERRO_VISUAL_DP, LOGIN, FORA_ESCOPO, TRANSBORDO, AGRADECIMENTO
        Mensagem: ${text}`

        const result = await model.generateContent(prompt)
        return result.response.text().trim() as Intent
    }
}