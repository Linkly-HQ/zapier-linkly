const zapier = require('zapier-platform-core');

// Use this to make test calls into your app:
const App = require('../../index');
const appTester = zapier.createAppTester(App);
// read the `.env` file into the environment, if available
zapier.tools.env.inject();

describe('triggers.link_click_webhook', () => {
  it('should process incoming webhook payload', async () => {
    const bundle = {
      cleanedRequest: {
        event: 'click',
        timestamp: '2025-01-15T10:30:00Z',
        link: {
          id: 9257140,
          name: 'My Campaign Link',
          url: 'https://example.com/landing-page',
          full_url: 'https://l.linklyhq.com/l/abc123',
          domain: 'l.linklyhq.com',
          slug: '/l/abc123',
          destination: 'https://example.com/landing-page',
          workspace_id: 4,
          enabled: true,
          cloaking: false,
          forward_params: true,
          block_bots: true,
          utm_source: 'newsletter',
          utm_medium: 'email',
          utm_campaign: 'spring-sale',
        },
        click: {
          country: 'US',
          is_eu_country: false,
          platform: 'desktop',
          browser_name: 'Chrome',
          referer: 'https://twitter.com/',
          isp: 'Comcast',
          bot_name: null,
          destination: 'https://example.com/landing-page',
          params: { utm_source: 'twitter' },
        },
      },
    };

    const results = await appTester(
      App.triggers['link_click_webhook'].operation.perform,
      bundle,
    );

    expect(results).toBeDefined();
    expect(results.length).toBe(1);
    expect(results[0].event).toBe('click');
    expect(results[0].link_id).toBe(9257140);
    expect(results[0].click_country).toBe('US');
    expect(results[0].click_browser_name).toBe('Chrome');
  });

  it('should have correct trigger configuration', () => {
    const trigger = App.triggers['link_click_webhook'];
    expect(trigger.operation.type).toBe('hook');
    expect(trigger.operation.performSubscribe).toBeDefined();
    expect(trigger.operation.performUnsubscribe).toBeDefined();
    expect(trigger.operation.perform).toBeDefined();
    expect(trigger.operation.performList).toBeDefined();
    expect(trigger.operation.inputFields).toBeDefined();
    expect(trigger.operation.inputFields.length).toBe(1);
    expect(trigger.operation.inputFields[0].key).toBe('link_id');
  });
});
