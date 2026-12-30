import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Amina Ben Salah' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'amina@example.com' })
  @IsEmail()
  email: string;
}
