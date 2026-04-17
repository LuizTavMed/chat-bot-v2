import { Intent } from "./IntentService";

export const responses: Record<Intent, string> = {
    SAUDACAO: 'Olá, seja bem vindo ao suporte BIDS. Em que posso ajudar?',
    ERRO_502: 'Desconecte o wifi e utilize somente o 4g para envio do seu B.O.',
    PROBLEMA_INTERFACE: 'Realize a configuração: Gerenciamento geral > tamanho e estilo da fonte. Padrão e primeira faixa.',
    VPN: 'Desconecte e conecte a VPN. Se persistir, reinicie o aparelho.',
    ERRO_408: 'Desconecte o Wi-fi e utilize somente o 4g.',
    EDITAR_BO: 'Puxe o card para esquerda e acione o botão azul.',
    ERRO_ENCAMINHAMENTO: 'Use apenas 4G. Desconecte o Wi-fi.',
    ERRO_VISUAL_DP: 'Verifique a rede e clique no botão DP vermelho.',
    LOGIN: 'Verifique seu login no expresso ou contate a Dtec.',
    FORA_ESCOPO: 'Só posso ajudar com o sistema BIDS.',
    TRANSBORDO: 'TRANSBORDO_HUMANO',
    AGRADECIMENTO: 'A equipe da GGTI está à disposição.'
}