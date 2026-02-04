import { IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested, IsBoolean } from "class-validator"
import { CreateLabelDto } from "./create-label.dto"
import { Type } from "class-transformer"
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class CreateNoteDto {
    
    @ApiProperty({ description: 'Title of the note' })
    @IsNotEmpty()
    @IsString()
    title: string

    @ApiPropertyOptional({ description: 'Optional description' })
    @IsString()
    description: string

    @ApiPropertyOptional({ description: 'Optional topic' })
    @IsString()
    topic: string

    @ApiPropertyOptional({ type: () => CreateLabelDto, isArray: true })
    @IsOptional()
    @ValidateNested({each:true}) //validates every object inside the array, the dto has a validation on its own
    @Type(() => CreateLabelDto) //Typing ist notwendig, weil die Typisierung beim Transpilieren in JS verloren geht
    labels?: CreateLabelDto[]

    // [Übung 5 - Important/Keywords] optionales Feld für Markierung als wichtig
    @ApiPropertyOptional({ description: 'Mark as important', default: false })
    @IsOptional()
    @IsBoolean()
    important?: boolean = false

    // [Übung 5 - Important/Keywords] optionale Keywords als kommaseparierte Liste
    @ApiPropertyOptional({ description: 'comma separated keywords' })
    @IsOptional()
    @IsString()
    keywords?: string
} 
