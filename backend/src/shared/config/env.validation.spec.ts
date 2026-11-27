import { envValidationSchema } from './env.validation';

describe('envValidationSchema', () => {
  const requiredValues = {
    DB_HOST: 'localhost',
    DB_USER: 'ember',
    DB_PASSWORD: '',
    DB_NAME: 'ember_restaurant',
    REDIS_HOST: 'localhost',
    JWT_SECRET: 'test-secret',
  };

  it('rejects a port outside the TCP port range', () => {
    const { error } = envValidationSchema.validate({
      ...requiredValues,
      PORT: 65536,
    });

    expect(error).toBeDefined();
  });

  it('rejects fractional database ports', () => {
    const { error } = envValidationSchema.validate({
      ...requiredValues,
      DB_PORT: 5432.5,
    });

    expect(error).toBeDefined();
  });

  it('accepts a valid application port', () => {
    const { error } = envValidationSchema.validate({
      ...requiredValues,
      PORT: 3000,
    });

    expect(error).toBeUndefined();
  });

  it('requires a long JWT secret in production', () => {
    const { error } = envValidationSchema.validate({
      ...requiredValues,
      NODE_ENV: 'production',
      JWT_SECRET: 'too-short',
    });

    expect(error).toBeDefined();
  });

  it('accepts the configured development secret outside production', () => {
    const { error } = envValidationSchema.validate({
      ...requiredValues,
      NODE_ENV: 'development',
      JWT_SECRET: 'too-short',
    });

    expect(error).toBeUndefined();
  });
});
