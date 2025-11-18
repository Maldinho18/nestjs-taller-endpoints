import { Injectable } from '@nestjs/common';

@Injectable()
export class FisicaService {
    velocidad(distancia: number, tiempo: number): number{
        return distancia / tiempo;
    }

    fuerza(masa: number, aceleracion: number): number {
        return masa * aceleracion;
    }
}
