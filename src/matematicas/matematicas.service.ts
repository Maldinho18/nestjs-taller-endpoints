import { Injectable } from '@nestjs/common';

@Injectable()
export class MatematicasService {
    esPrimo(numero: number): boolean {
        return false;
    }

    fibonacci(number: number): number{
        return 0;
    }

    mcd(a: number, b: number): number {
        return 1;
    }
}
