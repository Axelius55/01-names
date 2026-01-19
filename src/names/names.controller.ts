import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Put,
} from '@nestjs/common';
import { NamesService } from './names.service';
import { ApiBody, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('names')
export class NamesController {
  constructor(private readonly namesService: NamesService) {}

  @Post()
  @ApiBody({
    description: 'Anadir nombres',
    examples: {
      ejemplo1: {
        value: 'Axel',
      },
      ejemplo2: {
        value: 'Luis',
      },
    },
  })
  @ApiOperation({
    description: 'Crea un nuevo nombre y retorna true o false',
  })
  createName(@Body() data: { name: string }) {
    return this.namesService.createName(data.name);
  }

  @Get()
  @ApiOperation({
    description: 'Retorna todos los nombres',
  })
  findAll() {
    return this.namesService.findAll();
  }

  @Get('names')
  @ApiQuery({
    name: 'start',
    type: 'string',
    required: false,
    description: 'por medio de queries encontrar el nombre',
  })
  @ApiOperation({
    description:
      'Por query params retorna el nombre que se indique o parecidos',
  })
  getNames(@Query('start') start: string) {
    return this.namesService.getNames(start);
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: 'number',
    description: 'Indice del número a encontrar',
  })
  @ApiOperation({
    description: 'Retorna el nombre por medio del indice que se le proporcione',
  })
  findOne(@Param('id') id: string) {
    return this.namesService.findOne(+id);
  }

  @Put('/:name/:newName')
  @ApiParam({
    name: 'name',
    type: 'string',
    description: 'nombre original',
  })
  @ApiParam({
    name: 'newName',
    type: 'string',
    description: 'nombre nuevo',
  })
  @ApiOperation({
    description:
      'Actualiza un nombre del arreglo por otro que no este ya creado',
  })
  updateName(@Param('name') name: string, @Param('newName') newName: string) {
    return this.namesService.updateName(name, newName);
  }

  @Delete('clear')
  @ApiOperation({
    description: 'Borra todos los nombres',
  })
  clearNames() {
    return this.namesService.clearNames();
  }

  @Delete('/:name')
  @ApiParam({
    name: 'name',
    type: 'string',
    description: 'Nombre a eliminar',
  })
  @ApiOperation({
    description:
      'Retorna todos los nombres que sean diferentes al que se le proporcione',
  })
  remove(@Param('name') name: string) {
    return this.namesService.remove(name);
  }
}
