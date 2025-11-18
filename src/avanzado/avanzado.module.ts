import { Module } from '@nestjs/common';
import { AvanzadoController } from './avanzado.controller';
import { AvanzadoService } from './avanzado.service';

@Module({
  controllers: [AvanzadoController],
  providers: [AvanzadoService]
})
export class AvanzadoModule {}
