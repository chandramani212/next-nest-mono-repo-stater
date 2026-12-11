import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { getOptionsToken } from '@nestjs/throttler';
import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import request from 'supertest';
import type { App } from 'supertest/types';

import { AppModule } from './../src/app.module';
import { configureApp } from './../src/app.setup';

describe('Rate limiting (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getOptionsToken())
      .useValue([{ ttl: 60_000, limit: 2 }])
      .compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns 429 once the limit is exceeded', async () => {
    const server = app.getHttpServer();
    await request(server).get('/links').expect(200);
    await request(server).get('/links').expect(200);
    const res = await request(server).get('/links').expect(429);
    expect(res.headers['retry-after']).toBeDefined();
  });

  it('does not rate-limit the health check', async () => {
    const server = app.getHttpServer();
    for (let i = 0; i < 4; i++) {
      await request(server).get('/health').expect(200);
    }
  });
});
