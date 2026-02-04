import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { NoteService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { FindOneParams } from './findOneParams';
import { Note } from './entities/note.entity';
import { CreateLabelDto } from './dto/create-label.dto';
import { CreateReferenceDto } from './dto/create-reference.dto';

@ApiTags('notes')
@Controller('notes')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}
  // ===============| Routen für die Notes |======================
  @Post()
  async create(@Body() createNoteDto: CreateNoteDto) : Promise<Note> {
    return await this.noteService.create(createNoteDto);
  }

  @Get()
  findAll() {
    return this.noteService.findAll();
  }

  @Get(':id')
  async findOne(@Param() params: FindOneParams) {
    return this.noteService.findOne(params.id);
  }

  @Patch(':id')
  async update(@Param() params: FindOneParams, 
    @Body() updateNoteDto: UpdateNoteDto):Promise<Note> {
    
    const note = await this.findOneOrFail(params.id)
    return await this.noteService.update(note, updateNoteDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param() params: FindOneParams):Promise<void> {
    const note = await this.findOneOrFail(params.id)
    await this.noteService.remove(note);
  }

  // ===============| Routen für die Labels |======================

  @Post(':id/labels')
  async addLabels(
    @Param() {id}:FindOneParams,
    @Body() labels:CreateLabelDto[]):Promise<Note> {
    const note = await this.findOneOrFail(id)
    return await this.noteService.addLabels(note, labels)
  }

  @Delete(':id/labels')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeLabels(
    @Param() {id}:FindOneParams,
    @Body() labels:CreateLabelDto[]):Promise<void> {

    const note = await this.findOneOrFail(id)
    const labelsToRemove = [...labels.map((label) => label.name)];
    await this.noteService.removeLabels(note, labelsToRemove)
  }

  // ===============| Routen für die References |======================

  @Post(':id/references')
  async addReferences(
    @Param() {id}:FindOneParams,
    @Body() references:CreateReferenceDto[]):Promise<Note> {
    const note = await this.findOneOrFail(id)
    return await this.noteService.addReferences(note, references)
  }

  @Delete(':id/references')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeReferences(
    @Param() {id}:FindOneParams,
    @Body() references:CreateReferenceDto[]):Promise<void> {

    const note = await this.findOneOrFail(id)
    const linksToRemove = [...references.map((r) => r.link)];
    await this.noteService.removeReferences(note, linksToRemove)
  }

  // ===============| Hilfsfunktionen |======================

  /** liefert das über die ID identifizierte Element zurück oder
   *  signalisiert das Fehlen über eine Exception */
  private async findOneOrFail(id:string):Promise<Note> {
    const note = await this.noteService.findOne(id)
    if (!note)
      throw new NotFoundException()
    else return note
  }
}
