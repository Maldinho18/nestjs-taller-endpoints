import { Module } from '@nestjs/common';
import { FisicaController } from './fisica.controller';
import { FisicaService } from './fisica.service';

@Module({
  controllers: [FisicaController],
  providers: [FisicaService]
})
export class FisicaModule {}
