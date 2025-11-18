import { Controller, ParseIntPipe } from '@nestjs/common';
import { MatematicasService } from './matematicas.service';
import { Get, Param, Post, Body } from '@nestjs/common';

@Controller('matematicas')
export class MatematicasController {
    constructor(private readonly matematicasService: MatematicasService) {}

    @Get('primo/:numero')
    esPrimo(
        @Param('numero') numero: number,
    ) {
        return this.matematicasService.esPrimo(numero);
    }

    @Post('fibonacci')
    fibonacci(
        @Body('n', ParseIntPipe) n: number,
    
    ) {
        return this.matematicasService.fibonacci(n);
    }

    @Get('mcd/:a/:b')
    mcd(
        @Param('a', ParseIntPipe) a: number,
        @Param('b', ParseIntPipe) b: number, 
    ) {
        return this.matematicasService.mcd(a,b);
    }



}
