import { IsNotEmpty, IsOptional, IsString, IsEnum } from "class-validator"
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { ReferenceType } from '../entities/reference.entity'

// [Übung 5 - CreateReferenceDto]
export class CreateReferenceDto {

    @ApiPropertyOptional({ description: 'optional type', enum: ReferenceType })
    @IsOptional()
    @IsEnum(ReferenceType)
    type?: ReferenceType

    @ApiProperty({ description: 'description of the reference' })
    @IsNotEmpty()
    @IsString()
    description: string

    @ApiProperty({ description: 'link (unique identifier for removal). For books this can be an ISBN, for magazines an ISSN+issue, for web a URL' })
    @IsNotEmpty()
    @IsString()
    link: string

    @ApiPropertyOptional({ description: 'Author (for books/articles)' })
    @IsOptional()
    @IsString()
    author?: string

    @ApiPropertyOptional({ description: 'Book title (if applicable)' })
    @IsOptional()
    @IsString()
    bookTitle?: string

    @ApiPropertyOptional({ description: 'ISBN (for books)' })
    @IsOptional()
    @IsString()
    isbn?: string

    @ApiPropertyOptional({ description: 'ISSN (for magazines)' })
    @IsOptional()
    @IsString()
    issn?: string

    @ApiPropertyOptional({ description: 'Issue/volume (for magazines)' })
    @IsOptional()
    @IsString()
    issue?: string

    @ApiPropertyOptional({ description: 'Article title (for magazines/journals)' })
    @IsOptional()
    @IsString()
    article?: string
}
