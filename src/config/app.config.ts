import { registerAs } from "@nestjs/config"

export const appConfig = registerAs('app', ():AppConfig => ({
    applicationName: process.env.APP_NAME ?? undefined,
    port: parseInt((process.env.PORT || '3000'),10)
}))


export interface AppConfig {
    applicationName: string|undefined,
    port: number,
}