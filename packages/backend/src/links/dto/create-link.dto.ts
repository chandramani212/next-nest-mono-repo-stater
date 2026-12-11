import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUrl } from 'class-validator';

export class CreateLinkDto {
  @ApiProperty({ example: 'Turborepo docs' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'https://turborepo.dev/docs', format: 'uri' })
  @IsUrl()
  @IsNotEmpty()
  url!: string;

  @ApiProperty({ example: 'Find in-depth information about Turborepo.' })
  @IsString()
  @IsNotEmpty()
  description!: string;
}
