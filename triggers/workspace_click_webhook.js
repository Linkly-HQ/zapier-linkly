// Subscribe to workspace-level click webhooks
const subscribeHook = async (z, bundle) => {
  const options = {
    url: `https://app.linklyhq.com/api/v1/workspace/${bundle.authData.workspace_id}/webhooks`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-WORKSPACE-ID': bundle.authData.workspace_id,
      'X-API-KEY': bundle.authData.api_key,
    },
    body: {
      url: bundle.targetUrl,
    },
  };

  return z.request(options).then((response) => {
    response.throwForStatus();
    const result = response.json;
    return result;
  });
};

// Unsubscribe from workspace-level click webhooks
const unsubscribeHook = async (z, bundle) => {
  const hookId = encodeURIComponent(bundle.subscribeData.id);
  const options = {
    url: `https://app.linklyhq.com/api/v1/workspace/${bundle.authData.workspace_id}/webhooks/${hookId}`,
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-WORKSPACE-ID': bundle.authData.workspace_id,
      'X-API-KEY': bundle.authData.api_key,
    },
  };

  return z.request(options).then((response) => {
    response.throwForStatus();
    return response.json;
  });
};

// Process incoming webhook payload
const perform = async (z, bundle) => {
  const payload = bundle.cleanedRequest;

  // Transform the webhook payload to match main API field names
  return [
    {
      id: `${payload.link.id}-${payload.timestamp}`,
      link_id: payload.link.id,
      timestamp: payload.timestamp,
      country: payload.click.country,
      platform: payload.click.platform,
      browser: payload.click.browser_name,
      referer: payload.click.referer,
      isp: payload.click.isp,
      bot: payload.click.bot_name,
      url: payload.click.destination,
      params: payload.click.params,
    },
  ];
};

// Fallback for testing - fetches recent clicks via main API
const performList = async (z, bundle) => {
  const options = {
    url: `https://app.linklyhq.com/api/v1/workspace/${bundle.authData.workspace_id}/clicks/export`,
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-WORKSPACE-ID': bundle.authData.workspace_id,
      'X-API-KEY': bundle.authData.api_key,
    },
    params: {
      format: 'json',
    },
  };

  return z.request(options).then((response) => {
    response.throwForStatus();
    const results = response.json;

    // Return clicks with main API field names
    return results.slice(0, 3).map((x) => ({
      id: `${x.link_id}-${x.timestamp}`,
      link_id: x.link_id,
      timestamp: x.timestamp + 'Z',
      country: x.country,
      platform: x.platform,
      browser: x.browser,
      referer: x.referer,
      isp: x.isp,
      bot: x.bot,
      url: x.url,
      params: x.params,
    }));
  });
};

module.exports = {
  operation: {
    type: 'hook',
    performSubscribe: subscribeHook,
    performUnsubscribe: unsubscribeHook,
    perform: perform,
    performList: performList,
    outputFields: [
      { key: 'id', label: 'Event ID', type: 'string' },
      { key: 'link_id', label: 'Link ID', type: 'integer' },
      { key: 'timestamp', label: 'Timestamp', type: 'datetime' },
      { key: 'country', label: 'Country', type: 'string' },
      { key: 'platform', label: 'Platform', type: 'string' },
      { key: 'browser', label: 'Browser', type: 'string' },
      { key: 'referer', label: 'Referer', type: 'string' },
      { key: 'isp', label: 'ISP', type: 'string' },
      { key: 'bot', label: 'Bot', type: 'string' },
      { key: 'url', label: 'Destination URL', type: 'string' },
      { key: 'params', label: 'URL Parameters', type: 'string' },
    ],
    sample: {
      id: '9257140-2025-01-15T10:30:00',
      link_id: 9257140,
      timestamp: '2025-01-15T10:30:00Z',
      country: 'US',
      platform: 'desktop',
      browser: 'Chrome',
      referer: 'https://twitter.com/',
      isp: 'Comcast',
      bot: null,
      url: 'https://example.com/landing-page',
      params: '{"utm_source":"twitter"}',
    },
  },
  key: 'workspace_click_webhook',
  noun: 'Click',
  display: {
    label: 'Any Link Clicked (Instant)',
    description:
      'Triggers instantly when any Linkly link in your workspace is clicked. This is faster than the polling-based trigger.',
    directions:
      "This trigger fires in real-time when a link is clicked. If you want to filter clicks for a specific link, add a Zapier 'filter' step using the link_id field.",
    hidden: false,
  },
};
