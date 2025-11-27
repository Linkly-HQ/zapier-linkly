module.exports = {
  noun: 'Link',
  display: {
    hidden: false,
    description: 'Deletes an existing Linkly Link',
    label: 'Delete Link',
  },
  key: 'delete_link',
  operation: {
    inputFields: [
      {
        required: true,
        list: false,
        label: 'Link',
        helpText: 'Select the link to delete.',
        key: 'link_id',
        type: 'integer',
        dynamic: 'get_all_links.id.name',
        altersDynamicFields: false,
      },
    ],
    sample: {
      success: true,
      deleted: 27781828,
    },
    outputFields: [
      { key: 'success', label: 'Success', type: 'boolean' },
      { key: 'deleted', label: 'Deleted Link ID', type: 'integer' },
    ],
    perform: {
      headers: {
        'Content-Type': 'application/json',
        'X-WORKSPACE-ID': '{{bundle.authData.workspace_id}}',
        'X-API-KEY': '{{bundle.authData.api_key}}',
        Accept: 'application/json',
      },
      method: 'DELETE',
      params: {
        api_key: '{{bundle.authData.api_key}}',
        workspace_id: '{{bundle.authData.workspace_id}}',
        email: '{{bundle.authData.email}}',
      },
      removeMissingValuesFrom: { params: true, body: true },
      url: 'https://app.linklyhq.com/zapier/link/{{bundle.inputData.link_id}}',
    },
  },
};
