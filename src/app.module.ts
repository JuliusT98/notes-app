import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NoteModule } from './note/notes.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { appConfigurationSchema } from './config/configurationTypes';
import { appConfig } from './config/app.config';
import { typeOrmConfig } from './config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from './note/entities/note.entity';
import { Label } from './note/entities/label.entity';
import { Reference } from './note/entities/reference.entity';

@Module({
  imports: [
    //Variante I: Konfiguration funktioniert an allen Stellen des imports wg. forRootAsync()
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        ...configService.get('db'), //ergänzen der Konfigurationsparameter aus der OrmConfig
        entities:[Note, Label, Reference] //ergänzen der Entitäten, die benutzt werden sollen
      }),
    }),

    // Konfigurationsmodul laden und konfigurieren
    ConfigModule.forRoot({
      load: [appConfig, typeOrmConfig],
      validationSchema: appConfigurationSchema,
      validationOptions: { abortEarly:true},
    }),

    // Variante II: Konfiguration funktioniert nur nach dem ConfigModule wg. forRoot()
    // TypeOrmModule.forRoot({
    //   ...typeOrmConfig(), //ergänzen der Konfigurationsparameter aus der OrmConfig
    //     entities: [Note, Label] //ergänzen der Entitäten, die benutzt werden sollen
    // }),
    
       NoteModule, // weitere Module hier einfügen
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
