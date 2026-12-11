import 'reflect-metadata';
import { plainToInstance, Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsString, Max, Min, validateSync } from 'class-validator';

// Read the raw value: implicit conversion has already run Boolean('false') === true on `value`.
const toBoolean = ({ obj, key }: { obj: Record<string, unknown>; key: string }) => {
  const raw = obj[key];
  return typeof raw === 'string' ? ['true', '1', 'yes'].includes(raw.trim().toLowerCase()) : raw;
};

export class EnvironmentVariables {
  @IsIn(['development', 'production', 'test'])
  NODE_ENV: 'development' | 'production' | 'test' = 'development';

  @IsInt()
  @Min(1)
  @Max(65535)
  PORT: number = 3001;

  /** Comma-separated list of origins allowed by CORS. */
  @IsString()
  CORS_ORIGINS: string = 'http://localhost:3000';

  /** Defaults to on outside production. */
  @Transform(toBoolean)
  @IsBoolean()
  SWAGGER_ENABLED?: boolean;

  /** Rate-limit window in milliseconds. */
  @IsInt()
  @Min(1)
  THROTTLE_TTL: number = 60_000;

  /** Max requests per client within the window. */
  @IsInt()
  @Min(1)
  THROTTLE_LIMIT: number = 100;
}

export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
  const env = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
    exposeDefaultValues: true,
  });
  env.SWAGGER_ENABLED ??= env.NODE_ENV !== 'production';

  const errors = validateSync(env, { skipMissingProperties: false });
  if (errors.length > 0) {
    const details = errors.flatMap((e) => Object.values(e.constraints ?? {})).join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }
  return env;
}
