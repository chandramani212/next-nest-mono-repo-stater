import { ApiProperty } from '@nestjs/swagger';

export class Link {
  @ApiProperty({ example: 0 })
  id!: number;

  @ApiProperty({ example: 'https://turborepo.dev/docs', format: 'uri' })
  url!: string;

  @ApiProperty({ example: 'Turborepo docs' })
  title!: string;

  @ApiProperty({ example: 'Find in-depth information about Turborepo.' })
  description!: string;
}
