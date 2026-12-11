import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import request from 'supertest';
import type { App } from 'supertest/types';

import { AppModule } from './../src/app.module';
import { configureApp } from './../src/app.setup';

describe('App (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /health reports ok', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect((res) => {
        expect(res.body).toMatchObject({ status: 'ok' });
      });
  });

  it('sets security headers', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect('x-content-type-options', 'nosniff')
      .expect((res) => {
        expect(res.headers['x-powered-by']).toBeUndefined();
      });
  });

  it('allows CORS from the configured web origin only', async () => {
    const allowed = await request(app.getHttpServer())
      .get('/links')
      .set('Origin', 'http://localhost:3000');
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:3000');

    const denied = await request(app.getHttpServer())
      .get('/links')
      .set('Origin', 'https://evil.example');
    expect(denied.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('returns 404 JSON for unknown links', () => {
    return request(app.getHttpServer())
      .get('/links/999')
      .expect(404)
      .expect((res) => {
        expect(res.body).toMatchObject({ statusCode: 404, path: '/links/999' });
      });
  });
});
