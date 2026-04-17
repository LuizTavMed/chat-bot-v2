import { Client } from "whatsapp-web.js"
import { MessageController } from "../controller/MessageController"

export const setupWhatsAppRoutes = (client: Client) => {
    const controller = new MessageController()

    client.on('message', async (msg)  =>  {

         // 👇 MODO ESCUTA (Descomente para capturar IDs e depois apague) 👇
        // console.log(`[RADAR] Quem enviou: ${message.from} | Autor real: ${message.author || message.from} | Texto: ${message.body}`);

        if (msg.fromMe) return
        await controller.handle(msg) 
    })
}