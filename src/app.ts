import dotenv from 'dotenv'
import { setupWhatsAppRoutes } from './routes/whatsappRoutes'
import { initializeWhatsAppClient, whatsappClient } from './config/whatsapp'
dotenv.config()

console.log('Configurando rotas do WhatsApp...')
setupWhatsAppRoutes(whatsappClient)

console.log('Iniciando cliente whatsApp...')
initializeWhatsAppClient()