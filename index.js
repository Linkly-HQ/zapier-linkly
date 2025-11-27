const authentication = require('./authentication');
const getAllLinksTrigger = require('./triggers/get_all_links.js');
const workspaceClickWebhookTrigger = require('./triggers/workspace_click_webhook.js');
const linkClickWebhookTrigger = require('./triggers/link_click_webhook.js');
const createLinkCreate = require('./creates/create_link.js');
const updateLinkCreate = require('./creates/update_link.js');
const deleteLinkCreate = require('./creates/delete_link.js');
const getLinkSearch = require('./searches/get_link.js');
const getAllLinksSearch = require('./searches/get_all_links.js');

module.exports = {
  searches: {
    [getLinkSearch.key]: getLinkSearch,
    [getAllLinksSearch.key]: getAllLinksSearch,
  },
  platformVersion: require('zapier-platform-core').version,
  authentication: authentication,
  version: require('./package.json').version,
  creates: {
    [createLinkCreate.key]: createLinkCreate,
    [updateLinkCreate.key]: updateLinkCreate,
    [deleteLinkCreate.key]: deleteLinkCreate,
  },
  triggers: {
    [getAllLinksTrigger.key]: getAllLinksTrigger,
    [workspaceClickWebhookTrigger.key]: workspaceClickWebhookTrigger,
    [linkClickWebhookTrigger.key]: linkClickWebhookTrigger,
  },
  flags: { skipThrowForStatus: true },
};
