import { Test, TestingModule } from '@nestjs/testing';
import { IngrediensService } from './ingrediens.service';

describe('IngrediensService', () => {
  let service: IngrediensService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IngrediensService],
    }).compile();

    service = module.get<IngrediensService>(IngrediensService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
