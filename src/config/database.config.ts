import { registerAs } from "@nestjs/config"
import {TypeOrmModuleOptions } from '@nestjs/typeorm'

export const typeOrmConfig = registerAs('db', ():TypeOrmModuleOptions => ({

    type: 'mariadb',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USER, 
    password: process.env.DB_PASSWORD, 
    database: process.env.DB_DATABASE, 
    synchronize: true, // development only, changes schema information!!! 
    autoLoadEntities: false, // true (nicht standard würde alle benötigten Entitäten automatisch laden)
    })
)
