import { Module } from '@nestjs/common';
import { NoteService } from './notes.service';
import { NoteController } from './notes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { Label } from './entities/label.entity';
import { Reference } from './entities/reference.entity';

@Module({
  // Importiere das Note-Entity für dieses Modul um das passende Repository zu erstellen
  imports: [TypeOrmModule.forFeature([Note, Label, Reference])], 
  controllers: [NoteController],
  providers: [NoteService],
})
export class NoteModule {}
