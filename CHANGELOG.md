## 3.2.0

New action: Delete Link

1. New action: creates/delete_link - Delete an existing link by ID
2. Link dropdown to select which link to delete

## 3.1.0

New action: Update Link

1. New action: creates/update_link - Update an existing link by ID
2. Supports all link fields: destination URL, UTM parameters, tracking pixels, Open Graph, etc.
3. Link dropdown to select which link to update

## 3.0.0

Major update to click tracking triggers.

1. New trigger: trigger/workspace_click_webhook - instant webhook for any link clicked
2. New trigger: trigger/link_click_webhook - instant webhook for specific link clicked
3. Update search/get_link - renamed from "Find Link" to "Get Link"
4. Fix timestamp timezone - now includes UTC timezone indicator

Breaking changes:
- Click field names now match main API (browser, bot, url, timestamp)
- Removed polling-based click trigger in favor of instant webhooks

## 2.3.1

Bug fixes and improvements.

## 2.0.0

Added webhook support for click events.

## 1.0.0

Initial release to public.
