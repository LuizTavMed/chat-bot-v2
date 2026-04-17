import { GoogleGenerativeAI } from "@google/generative-ai"

export type Intent = | 'SAUDACAO' | 'ERRO_502' | 'PROBLEMA_INTERFACE' | 'VPN' | 'ERRO_408' | 'EDITAR_BO' | 'ERRO_ENCAMINHAMENTO' | 'ERRO_VISUAL_DP' | 'LOGIN' | 'FORA_ESCOPO' | 'TRANSBORDO' | 'AGRADECIMENTO'

export class IntentService {
    private genAI: GoogleGenerativeAI
    private provider: string
    private ollamaUrl: string
    private ollamaModel: string

    constructor() {
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
        this.provider = (process.env.LLM_PROVIDER || 'gemini').toLowerCase()
        this.ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434'
        this.ollamaModel = process.env.OLLAMA_MODEL || 'intent-classification'
    }

    async classifyWithOllama(text: string): Promise<Intent> {
        const response = await fetch(`${this.ollamaUrl}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: this.ollamaModel,
                prompt: text,
                stream: false,
            }),
        })
        const data = await response.json()
        return data.response.trim() as Intent
    }

    async classifyWithGemini(text: string): Promise<Intent> {
        const model = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

        const prompt = `Classifique a inteção.
        Responda apenas com UMA dessas opções: SAUDACAO, ERRO_502, PROBLEMAS_INTERFACE, VPN, ERRO_408, EDITAR_BO, ERRO_ENCAMINHAMENTO, ERRO_VISUAL_DP, LOGIN, FORA_ESCOPO, TRANSBORDO, AGRADECIMENTO
        Mensagem: ${text}`

        const result = await model.generateContent(prompt)
        return result.response.text().trim() as Intent
    }


    async classify(text: string): Promise<Intent> {
        if (this.provider === 'ollama') {
            return this.classifyWithOllama(text);
        }
        return this.classifyWithGemini(text);
    }
}