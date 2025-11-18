import { Injectable } from '@nestjs/common';
import { EcuacionCuadraticaDto } from './dto/ecuacion-cuadratica.dto';
import { AnalisisEstadisticoDto } from './dto/analisis-estadistico.dto';

@Injectable()
export class AvanzadoService {
    ecuacionCuadratica(dto: EcuacionCuadraticaDto) {
        const { a, b, c } = dto;

        return {
            solucionesReales: false,
            resultado: []
        }
    }

    analisisEstadistico(dto: AnalisisEstadisticoDto) {
        const { numeros } = dto;
        return {
            media: 0,
            mediana: 0,
            moda: [] as number[],
        } 
    }
}
