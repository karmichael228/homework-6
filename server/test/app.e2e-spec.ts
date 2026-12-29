import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';

describe('/sources', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET сначала возвращает пустой список', async () => {
    await request(app.getHttpServer()).get('/sources').expect(200, []);
  });

  it('POST создаёт запись, и её возвращает следующий GET', async () => {
    const created = await request(app.getHttpServer())
      .post('/sources')
      .send({ title: '  Документация React  ' })
      .expect(201);

    expect(created.body).toMatchObject({ id: 1, title: 'Документация React' });
    await request(app.getHttpServer())
      .get('/sources')
      .expect(200, [created.body]);
  });

  it.each([{ title: '' }, { title: '   ' }, { title: 42 }, {}])(
    'POST %j возвращает 400 и не меняет список',
    async (body) => {
      await request(app.getHttpServer()).post('/sources').send(body).expect(400);
      await request(app.getHttpServer()).get('/sources').expect(200, []);
    },
  );

  it('POST принимает 200 символов и отклоняет 201', async () => {
    await request(app.getHttpServer())
      .post('/sources')
      .send({ title: 'я'.repeat(201) })
      .expect(400);
    await request(app.getHttpServer()).get('/sources').expect(200, []);

    await request(app.getHttpServer())
      .post('/sources')
      .send({ title: 'я'.repeat(200) })
      .expect(201);
  });
});
