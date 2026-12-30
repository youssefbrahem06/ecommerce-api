import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true, versionKey: false })
export class User {
  @ApiProperty({ type: String, example: '665f1c2e8b3e4a0012a4c001' })
  _id: string;

  @ApiProperty({ example: 'Amina Ben Salah' })
  @Prop({ required: true })
  name: string;

  // unique : MongoDB crée un index qui interdit deux emails identiques.
  // lowercase : A@mail.com et a@mail.com sont considérés comme le même email.
  @ApiProperty({ example: 'amina@example.com' })
  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
