import { AppConfig } from "./app.config";
import * as Joi from 'joi'

export interface ConfigurationTypes {
    app: AppConfig
}

// Überprüfung des Vorhandenseins und der Korrektheit von 
// Umgebungsvariablen hinsichtlich des Typs
export const appConfigurationSchema = Joi.object({
    applicationName: Joi.string(),
    port: Joi.number().default(3000),

    DB_HOST: Joi.string().default('localhost'),
    DB_PORT: Joi.number().default(5432),
    DB_USER: Joi.string().required(), 
    DB_PASSWORD: Joi.string().required(), 
    DB_DATABASE: Joi.string().required(),
})
