const zapier = require('zapier-platform-core');

// Use this to make test calls into your app:
const App = require('../../index');
const appTester = zapier.createAppTester(App);
// read the `.env` file into the environment, if available
zapier.tools.env.inject();

describe('searches.get_all_links', () => {
  it('should run', async () => {
    const bundle = {
      authData: {
        workspace_id: process.env.WORKSPACE_ID,
        api_key: process.env.API_KEY,
      },
      inputData: {},
    };

    const results = await appTester(
      App.searches['get_all_links'].operation.perform,
      bundle,
    );
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });
});
