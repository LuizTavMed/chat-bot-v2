import { Message } from "whatsapp-web.js";
import { IntentService } from "../service/IntentService";
import { stateService } from "../service/StateService";
import { responses } from "../service/ResponseService";

export class MessageController {
    private intentService = new IntentService()
    private state = new stateService()

    async handle(message: Message) {
        const user = message.author || message.from

        if (await this.state.isSilenciado(user)) return

        const intent = await this.intentService.classify(message.body)

        console.log(`Intent: ${intent}`)

        if (intent === 'TRANSBORDO') {
            await message.reply('A sua dúvida será respondida pela nossa equipe')
            await this.state.silenciar(user)
            return
        }

        const resposta = responses[intent]
        await message.reply(`🤖 ${resposta}`)
    }
} 