import { IsNotEmpty, IsOptional, IsString } from "class-validator"
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

// [Übung 5 - CreateReferenceDto]
export class CreateReferenceDto {

    @ApiPropertyOptional({ description: 'optional type e.g. article, video' })
    @IsOptional()
    @IsString()
    type?: string

    @ApiProperty({ description: 'description of the reference' })
    @IsNotEmpty()
    @IsString()
    description: string

    @ApiProperty({ description: 'link (unique identifier for removal)' })
    @IsNotEmpty()
    @IsString()
    link: string
}
