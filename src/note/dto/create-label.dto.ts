import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { LabelColor } from "src/LabelColor";
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLabelDto {
    
    @ApiProperty({ description: 'Label name', maxLength: 50 })
    @IsNotEmpty()
    @IsString()
    @MaxLength(50)
    name: string

    @ApiPropertyOptional({ enum: LabelColor })
    @IsOptional()
    @IsEnum(LabelColor)
    color?: LabelColor
}