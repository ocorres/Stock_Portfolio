export default {
  testEnvironment: 'jsdom',
  testEnvironmentOptions: { url: 'http://localhost/' },
  testMatch: ['<rootDir>/tests/ui/**/*.test.js'],
  transform: {},
  verbose: true,
  clearMocks: true,
  restoreMocks: true,
};
