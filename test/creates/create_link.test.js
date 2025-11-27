const zapier = require('zapier-platform-core');

// Use this to make test calls into your app:
const App = require('../../index');
const appTester = zapier.createAppTester(App);
// read the `.env` file into the environment, if available
zapier.tools.env.inject();

describe('creates.create_link', () => {
  it('should run', async () => {
    const bundle = {
      authData: {
        workspace_id: process.env.WORKSPACE_ID,
        api_key: process.env.API_KEY,
      },
      inputData: {
        url: 'https://example.com/zapier-test-' + Date.now(),
        name: 'Zapier Test Link',
      },
    };

    const result = await appTester(
      App.creates['create_link'].operation.perform,
      bundle,
    );
    expect(result).toBeDefined();
    expect(result.id).toBeDefined();
    expect(result.full_url).toBeDefined();
  });
});
