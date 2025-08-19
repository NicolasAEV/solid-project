import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Persona, PersonaDocument } from '../schema/personas.schema';
import { Model } from 'mongoose';
import { CreatePersonaDto } from '../dto/create-persona.dto';
import { UpdatePersonaDto } from '../dto/update-persona.dto';

@Injectable()
export class PersonasService {
  // Service methods for managing personas will be implemented here
  // For example, methods to create, update, delete, and find personas
  // This service will use the CreatePersonaDto and UpdatePersonaDto for data transfer
  // single responsability why ?
  // because if tomorrow do you need changed logic of notifications,
  // you can do it without affecting the personas module

  constructor(
    @InjectModel(Persona.name)
    private readonly personaModel: Model<PersonaDocument>,
  ) {}
  async create(createPersonaDto: CreatePersonaDto): Promise<Persona> {
    const persona = new this.personaModel(createPersonaDto);
    return persona.save();
  }

  async findAll(): Promise<Persona[]> {
    return this.personaModel.find().exec();
  }

  async findOne(id: string): Promise<Persona | null> {
    return this.personaModel.findById(id).exec();
  }

  async update(
    id: string,
    updatePersonaDto: UpdatePersonaDto,
  ): Promise<Persona | null> {
    return this.personaModel
      .findByIdAndUpdate(id, updatePersonaDto, { new: true })
      .exec();
  }

  async remove(id: string): Promise<Persona | null> {
    return this.personaModel.findByIdAndDelete(id).exec();
  }
}
