import { describe, it, expect } from '@jest/globals';

import { validateEnv } from './env.validation';

describe('validateEnv', () => {
  it('applies defaults when nothing is set', () => {
    const env = validateEnv({});
    expect(env).toMatchObject({
      NODE_ENV: 'development',
      PORT: 3001,
      CORS_ORIGINS: 'http://localhost:3000',
      SWAGGER_ENABLED: true,
      THROTTLE_TTL: 60_000,
      THROTTLE_LIMIT: 100,
    });
  });

  it('converts string values from process.env', () => {
    const env = validateEnv({ PORT: '8080', THROTTLE_LIMIT: '5', SWAGGER_ENABLED: 'false' });
    expect(env.PORT).toBe(8080);
    expect(env.THROTTLE_LIMIT).toBe(5);
    expect(env.SWAGGER_ENABLED).toBe(false);
  });

  it('disables Swagger by default in production', () => {
    expect(validateEnv({ NODE_ENV: 'production' }).SWAGGER_ENABLED).toBe(false);
  });

  it('rejects invalid values', () => {
    expect(() => validateEnv({ PORT: 'abc' })).toThrow(/Invalid environment configuration/);
    expect(() => validateEnv({ NODE_ENV: 'staging' })).toThrow(/NODE_ENV/);
  });
});
