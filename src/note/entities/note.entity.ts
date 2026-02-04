import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Label as Label } from "./label.entity"
import { Reference } from "./reference.entity"

@Entity()
export class Note {

    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({type:"varchar", length:"50"})
    @Index()
    title: string

    @Column({type: 'text', nullable:false})
    @Index()
    description: string

    @Column({nullable:true})
    topic: string

    @Column({nullable:true})
    dueDate: Date

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    // eine Notiz kann mehrere Labels haben
    @OneToMany(
        ()=> Label, //Objekt auf der anderen Seite der Beziehung
        (label) => label.note, //Attribut das die Verknüpfung herstellt
        {cascade:true} //Änderungen werden zur verbundenen Tabelle proppagiert
    ) 
    labels: Label[]

    // [Übung 5 - Important/Keywords] Eine Notiz kann als wichtig markiert werden und Keywords haben
    @Column({default:false})
    important: boolean

    @Column({type:'text', nullable:true})
    @Index()
    keywords: string

    // [Übung 5 - References] Eine Notiz kann mehrere Referenzen (Links, Bücher, Zeitschriften) haben
    @OneToMany(
        ()=> Reference,
        (reference) => reference.note,
        {cascade:true}
    )
    references: Reference[]
}
