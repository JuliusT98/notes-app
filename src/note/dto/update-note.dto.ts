import { PartialType } from '@nestjs/mapped-types';
import { CreateNoteDto } from './create-note.dto';

//eine abgeleitete DTO-Klasse, die alle Attribute aus der Elternklasse optional macht
export class UpdateNoteDto extends PartialType(CreateNoteDto) {}
