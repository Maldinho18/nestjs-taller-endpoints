import { Test, TestingModule } from '@nestjs/testing';
import { AvanzadoController } from './avanzado.controller';

describe('AvanzadoController', () => {
  let controller: AvanzadoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AvanzadoController],
    }).compile();

    controller = module.get<AvanzadoController>(AvanzadoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
