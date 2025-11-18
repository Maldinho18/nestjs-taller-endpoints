import { Test, TestingModule } from '@nestjs/testing';
import { AvanzadoService } from './avanzado.service';

describe('AvanzadoService', () => {
  let service: AvanzadoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AvanzadoService],
    }).compile();

    service = module.get<AvanzadoService>(AvanzadoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
