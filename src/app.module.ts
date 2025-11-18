import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MatematicasModule } from './matematicas/matematicas.module';
import { FisicaModule } from './fisica/fisica.module';
import { AvanzadoModule } from './avanzado/avanzado.module';

@Module({
  imports: [MatematicasModule, FisicaModule, AvanzadoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
