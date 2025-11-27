module.exports = {
  test: {
    body: {
      api_key: '{{bundle.authData.api_key}}',
      workspace_id: '{{bundle.authData.workspace_id}}',
    },
    headers: {
      'X-WORKSPACE-ID': '{{bundle.authData.workspace_id}}',
      'X-API-KEY': '{{bundle.authData.api_key}}',
    },
    method: 'POST',
    params: {
      workspace_id: '{{bundle.authData.workspace_id}}',
      api_key: '{{bundle.authData.api_key}}',
    },
    url: 'https://app.linklyhq.com/zapier/test',
  },
  fields: [
    {
      computed: false,
      required: true,
      label: 'API Key',
      helpText:
        'Your secret API key. Generate one at [Settings → API](https://app.linklyhq.com/app/user/api). Keep this secure!',
      key: 'api_key',
      type: 'password',
    },
    {
      computed: false,
      required: true,
      label: 'Workspace ID',
      helpText:
        'Your numeric Workspace ID. Find it at [Settings → API](https://app.linklyhq.com/app/user/api).',
      key: 'workspace_id',
      type: 'string',
    },
  ],
  type: 'custom',
  customConfig: {},
  connectionLabel: 'Linkly Workspace {{bundle.authData.workspace_id}}',
};
