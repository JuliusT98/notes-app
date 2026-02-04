import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { Repository } from 'typeorm';
import { CreateLabelDto } from './dto/create-label.dto';
import { Label } from './entities/label.entity';
import { CreateReferenceDto } from './dto/create-reference.dto';
import { Reference } from './entities/reference.entity';

@Injectable()
export class NoteService {

  constructor(
  @InjectRepository(Note) private readonly noteRepository: Repository<Note>,
  @InjectRepository(Label) private readonly labelRepository: Repository<Label>,
  @InjectRepository(Reference) private readonly referenceRepository: Repository<Reference>) {}

  // ===============| Services für die Notes |======================

  async create(createNoteDto: CreateNoteDto): Promise<Note> {

    //Vemeiden der Speicherung von doppelten Labels
    if (createNoteDto.labels) { //labels sind optional, kann also undefined sein
      createNoteDto.labels = this.getUniqueLabels(createNoteDto.labels)

      // createNoteDto.labels.forEach((label) => {
      //   console.log("Label name:"+label.name)
      //   console.log("Label color:"+label.color)
      // })
    }
    return await this.noteRepository.save(createNoteDto)
  }

  async findAll():Promise<Note[]> {
    // Lade Labels und References mit
    return await this.noteRepository.find({relations:['labels','references']});
  }

  async findOne(id:string):Promise<Note | null> {
    //Variante 1: einfaches Suchen nach einzelnem Attribut
    // (funktioniert nicht mit verbundenen Tabellen)
    //return await this.noteRepository.findOneBy({id})

    //Variante 2: Verknüpfen von Argumenten 
    // (für verbundene Objekte, in diesem Fall die Labels und References)
    return await this.noteRepository.findOne({
      where: {id},
      relations: ['labels','references']
    })
    
  }

  async update(note: Note, updateNoteDto: UpdateNoteDto): Promise<Note> {

  //Vemeiden der Speicherung von doppelten Labels
    if (updateNoteDto.labels) { //labels sind optional, kann also undefined sein
      updateNoteDto.labels = this.getUniqueLabels(updateNoteDto.labels)
    }
    Object.assign(note, updateNoteDto) //alle Felder vom DTO in das Objekt kopieren
    return await this.noteRepository.save(note)
  }

  async remove(note: Note):Promise<void> {
    
    //1. Variante funktioniert nur bei unverbundenen Entitäten
    //await this.noteRepository.delete(id)

    //2. Variante für die Nutzung von verbundenen Entitäten
    await this.noteRepository.remove(note)
  }

  // ===============| Services für die Labels |======================

  async addLabels(note:Note, labelDtos:CreateLabelDto[]):Promise<Note> {
  
    //Extrahieren der existierenden Label-Namen als Array of Strings
    const existingLabelNames = new Set(note.labels.map((label)=>label.name))

    //Labels auf Einzigartikeit filtern
    const uniqueLabelDtos:CreateLabelDto[] = this.getUniqueLabels(labelDtos)

    //Umwandeln der labels im DTO in ein Label-Objekt in zwei Schritten...
    const newLabels = uniqueLabelDtos
    .filter((dto) => !existingLabelNames.has(dto.name)) //ausfiltern existierender Labels
    .map((label) => this.labelRepository.create(label)) //neue Labels erzeugen über Repo-Methode

    // newLabels.forEach((label) => {
    //   console.log("Label name:"+label.name)
    //   console.log("Label color:"+label.color)
    // })

    //...um die Label dann zu vereinigen und zu speichern, falls es neue Labels gibt
    if (newLabels) {
      note.labels = [...note.labels, ...newLabels]
      return await this.noteRepository.save(note)
    } else {
      return note //unverändertes Objekt, es waren keine neuen Labels dabei
    }
  }

  async removeLabels(note:Note, labelsToRemove:string[]):Promise<Note> {
  
    //ausfiltern der Labels, die entfernt werden sollen ...
    note.labels = note.labels.filter(
      (label) => !labelsToRemove.includes(label.name)
    )
    // ...und speichern der veränderten Entität
    return await this.noteRepository.save(note)
  }

  // ===============| Services für die References |======================

  async addReferences(note:Note, refDtos:CreateReferenceDto[]):Promise<Note> {

    // existierende links als Set
    const existingLinks = new Set(note.references.map((r)=>r.link))

    // einmalige Referenzen filtern
    const uniqueRefDtos = this.getUniqueReferences(refDtos)

    const newReferences = uniqueRefDtos
      .filter((dto) => !existingLinks.has(dto.link))
      .map((dto) => this.referenceRepository.create(dto))

    if (newReferences) {
      note.references = [...note.references, ...newReferences]
      return await this.noteRepository.save(note)
    } else {
      return note
    }
  }

  async removeReferences(note:Note, linksToRemove:string[]):Promise<Note> {
    note.references = note.references.filter((r) => !linksToRemove.includes(r.link))
    return await this.noteRepository.save(note)
  }

  // ===============| Hilfsfunktionen |======================
  
  /**
   * Filtert die doppelten Labels aus dem DTO */
  private getUniqueLabels(labelDtos: CreateLabelDto[]): CreateLabelDto[] {

    const mapOfUniqueLabels = new Map<string, CreateLabelDto>();
    for (const item of labelDtos) {
      if (!mapOfUniqueLabels.has(item.name)) 
        mapOfUniqueLabels.set(item.name, item); // immer das erste Label von mehreren berücksichtigen
    }
    return [...mapOfUniqueLabels.values()];
  }

  /** Filtert doppelte References (via link) */
  private getUniqueReferences(refDtos: CreateReferenceDto[]): CreateReferenceDto[] {
    const map = new Map<string, CreateReferenceDto>();
    for (const item of refDtos) {
      if (!map.has(item.link)) map.set(item.link, item)
    }
    return [...map.values()]
  }
}
