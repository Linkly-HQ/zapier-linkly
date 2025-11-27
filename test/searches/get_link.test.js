const zapier = require('zapier-platform-core');

// Use this to make test calls into your app:
const App = require('../../index');
const appTester = zapier.createAppTester(App);
// read the `.env` file into the environment, if available
zapier.tools.env.inject();

describe('searches.get_link', () => {
  it('should run with valid link id', async () => {
    // First create a link to search for
    const createBundle = {
      authData: {
        workspace_id: process.env.WORKSPACE_ID,
        api_key: process.env.API_KEY,
      },
      inputData: {
        url: 'https://example.com/search-test-' + Date.now(),
        name: 'Search Test Link',
      },
    };

    const createdLink = await appTester(
      App.creates['create_link'].operation.perform,
      createBundle,
    );

    // Now search for the created link
    const searchBundle = {
      authData: {
        workspace_id: process.env.WORKSPACE_ID,
        api_key: process.env.API_KEY,
      },
      inputData: {
        id: createdLink.id,
      },
    };

    const results = await appTester(
      App.searches['get_link'].operation.perform,
      searchBundle,
    );
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe(createdLink.id);
  });
});
