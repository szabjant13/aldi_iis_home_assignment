interface EnvironmentConfig {
  gui: {
    baseURL: string;
  };
  api: {
    baseURL: string;
  };
}

const requiredEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
};

export const environments: EnvironmentConfig = {
  gui: {
    baseURL: requiredEnv('GUI_BASE_URL'),
  },
  api: {
    baseURL: requiredEnv('API_BASE_URL'),
  },
};