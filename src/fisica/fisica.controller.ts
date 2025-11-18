import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { FisicaService } from './fisica.service';

@Controller('fisica')
export class FisicaController {
    constructor(private readonly fisicaService: FisicaService){}

    @Get('velocidad')
    velocidad(
        @Query('distancia', ParseIntPipe)distancia: number,
        @Query('tiempo', ParseIntPipe)tiempo: number,
    ) {
        return this.fisicaService.velocidad(distancia, tiempo);
    }

    @Post('fuerza')
    fuerza(
        @Body('masa', ParseIntPipe) masa: number,
        @Body('aceleracion', ParseIntPipe) aceleracion: number,
    ) {
        return this.fisicaService.fuerza(masa, aceleracion);
    }
}
