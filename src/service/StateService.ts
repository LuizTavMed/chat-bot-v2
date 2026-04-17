import Redis from "ioredis";

const redis = new Redis()

export class stateService {
    async silenciar(user: string) {
        await redis.set(`silenciado: ${user}`, '1')
    }

    async reativar(user: string) {
        await redis.del(`silenciado: ${user}`)
    }

    async isSilenciado(user: string) {
        return (await redis.get(`silenciado: ${user}`))
    }
}