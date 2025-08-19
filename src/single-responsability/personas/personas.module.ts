import { Module } from '@nestjs/common';
import { PersonasService } from './personas.service';
import { PersonasController } from './personas.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PersonaSchema } from '../schema/personas.schema';

@Module({
  controllers: [PersonasController],
  providers: [PersonasService],
  imports: [
    MongooseModule.forFeature([{ name: 'Persona', schema: PersonaSchema }]),
  ],
})
export class PersonasModule {}
