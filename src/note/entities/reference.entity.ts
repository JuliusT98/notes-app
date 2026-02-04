import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Note } from "./note.entity"

export enum ReferenceType {
    Web = 'web',
    Book = 'book',
    Magazine = 'magazine'
}

// [Übung 5 - Reference Entity]
// Diese Entität repräsentiert weiterführende Informationen (Links, Bücher, Zeitschriften)
@Entity()
export class Reference {

    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({type: 'varchar', length: 50, nullable:true})
    type: string

    @Column({type: 'text'})
    description: string

    @Column({type: 'text'})
    link: string

    // explicit foreign key column
    @Column()
    noteId: string

    @ManyToOne(
        ()=> Note,
        (note) => note.references,
        {onDelete: 'CASCADE', orphanedRowAction:'delete'}
    )
    note: Note

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
