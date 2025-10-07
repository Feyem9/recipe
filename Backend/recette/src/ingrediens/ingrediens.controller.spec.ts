import { Test, TestingModule } from '@nestjs/testing';
import { IngrediensController } from './ingrediens.controller';

describe('IngrediensController', () => {
  let controller: IngrediensController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngrediensController],
    }).compile();

    controller = module.get<IngrediensController>(IngrediensController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
