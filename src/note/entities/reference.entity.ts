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

    // Typ der Referenz (web/book/magazine)
    @Column({ type: 'enum', enum: ReferenceType, nullable:true })
    type?: ReferenceType

    @Column({type: 'text'})
    description: string

    @Column({type: 'text'})
    link: string

    // optionale Felder zur besseren Modellierung von Büchern/Zeitschriften
    @Column({ type: 'varchar', length: 50, nullable: true })
    author?: string

    @Column({ type: 'varchar', length: 200, nullable: true })
    bookTitle?: string

    @Column({ type: 'varchar', length: 20, nullable: true })
    isbn?: string

    @Column({ type: 'varchar', length: 20, nullable: true })
    issn?: string

    @Column({ type: 'varchar', length: 50, nullable: true })
    issue?: string

    @Column({ type: 'varchar', length: 200, nullable: true })
    article?: string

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
