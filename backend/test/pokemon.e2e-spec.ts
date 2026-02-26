import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Pokemon endpoints (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /pokemon debe responder array', async () => {
    const res = await request(app.getHttpServer())
      .get('/pokemon?limit=5&offset=0')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeLessThanOrEqual(5);
    expect(res.body[0]).toHaveProperty('id');
    expect(res.body[0]).toHaveProperty('name');
    expect(res.body[0]).toHaveProperty('price');
  });

  it('GET /pokemon/1 debe traer imageAnimated', async () => {
    const res = await request(app.getHttpServer())
      .get('/pokemon/1')
      .expect(200);

    expect(res.body).toHaveProperty('imageAnimated');
    expect(typeof res.body.imageAnimated).toBe('string');
  });
});
