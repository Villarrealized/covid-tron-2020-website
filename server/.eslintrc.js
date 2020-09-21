module.exports = {
    root: true,
    env: {
      node: true,
      mocha: true,
    },
    extends: "airbnb-base",
    rules: {
      'no-console': 'off',
      'no-debugger': 'off',
      'no-underscore-dangle': 'off'
    },
    overrides: [
      {
        files: ['src/**/*.test.js'],
        rules: {
          'func-names': 'off',
          'prefer-arrow-callback': 'off',
          'no-restricted-syntax': 'off',
          'no-await-in-loop': 'off'
        },
      },
    ],
  };