import { Body, Controller, Post } from '@nestjs/common';
import { AvanzadoService } from './avanzado.service';
import { EcuacionCuadraticaDto } from './dto/ecuacion-cuadratica.dto';
import { AnalisisEstadisticoDto } from './dto/analisis-estadistico.dto';

@Controller('avanzado')
export class AvanzadoController {
    constructor(private readonly avanzadoService: AvanzadoService) {}

    @Post('ecuacion-cuadratica')
    ecuacionCuadratica(
        @Body() dto: EcuacionCuadraticaDto,
    ) {
        return this.avanzadoService.ecuacionCuadratica(dto);
    }

    @Post('analisis-estadistico')
    analisisEstadistico(
        @Body() dto: AnalisisEstadisticoDto,
    ) {
        return this.avanzadoService.analisisEstadistico(dto);
    }
    
}
