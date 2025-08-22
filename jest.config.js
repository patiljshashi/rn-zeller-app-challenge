// jest.config.js
module.exports = {
  preset: 'react-native',

  // Add setup after env for testing-library + extra matchers
  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect',
  ],

  // Make sure RN dependencies get transformed
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation)/)',
  ],


  // Optional: if you want to stub out images/assets
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};
