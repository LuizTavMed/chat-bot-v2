import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from 'qrcode-terminal'

export const whatsappClient = new Client({
    authStrategy: new LocalAuth(),
    authTimeoutMs: 60000,
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
})

export const initializeWhatsAppClient = () => {
    whatsappClient.on('qr', (qr) => {
        console.log('QR Code recebido, escaneie para conectar:')
        qrcode.generate(qr, {small: true})
    })

    whatsappClient.on('ready', () => {
        console.log('Cliente WhatsaApp está pronto!')
    })

    whatsappClient.initialize()
}