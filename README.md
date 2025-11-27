# Linkly Zapier Integration

Official Zapier integration for [Linkly](https://linklyhq.com) - the link shortener and click tracking platform.

## Features

### Triggers
- **New Link Click** - Triggers instantly when any link in your workspace is clicked
- **Specific Link Click** - Triggers when a specific link is clicked

### Actions
- **Create Link** - Create a new Linkly shortlink with custom slug, UTM parameters, retargeting pixels, and more
- **Update Link** - Update an existing Linkly link
- **Delete Link** - Delete a Linkly link
- **Get Link** - Look up link details by ID

### Searches
- **Find Link** - Search for links in your workspace

## Authentication

This integration uses API Key authentication:

1. Log in to [Linkly](https://app.linklyhq.com)
2. Go to **Settings → API**
3. Generate a new API key
4. Copy your **API Key** and **Workspace ID**

## Installation

This integration is available on the [Zapier App Directory](https://zapier.com/apps/linkly/integrations).

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Deploy to Zapier
zapier push
```

## Links

- [Linkly Website](https://linklyhq.com)
- [Linkly Support](https://linklyhq.com/support)
- [API Documentation](https://linklyhq.com/support/api)
- [Zapier Integration Guide](https://linklyhq.com/support/zapier-integration)

## License

MIT License - see [LICENSE](LICENSE) for details.
