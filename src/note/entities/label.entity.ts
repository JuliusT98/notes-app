import { LabelColor } from "src/LabelColor"
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm"
import { Note } from "./note.entity"

@Entity()
@Unique(["name", "noteId"]) //jedes Label nur einmal pro Note
export class Label {

    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({type:"varchar", length:"50"})
    name: string

    @Column({type:'enum', enum:LabelColor, default:LabelColor.Gray})
    color: LabelColor

    //this is an implicitly created column made explicit
    @Column()
    noteId: string

    // ein Label  gehört immer zu einem Task
    @ManyToOne(
        ()=>Note, //Objekt auf der anderen Seite der Beziehung
        (note) => note.labels, //Attribut das die Verknüpfung herstellt
        {
            onDelete:'CASCADE', //Änderungen werden zur verbundenen Tabelle proppagiert
            orphanedRowAction:'delete' //Zeilen ohne Fremdbeziehung werden gelöscht
        })
    note: Note

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
