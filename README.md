# Discord File Finder

<img src="sky.png" alt="SkyNox logo" width="96" />

Version 0.9.0 · Developed by SkyNox · MIT License

Discord File Finder is a local Chromium extension for finding attachments you previously sent from your own Discord account. It indexes attachment and message metadata and provides a searchable local library. It is an independent utility, not an official Discord product or an account-management service.

## Security before use

The scanner uses a Discord user-session token as its Authorization credential. A valid token can carry broad authority over the authenticated account.

See [SECURITY.md](SECURITY.md) for credential handling, privacy and security information. The published source is available for independent inspection. SHA-256 integrity verification is required as described in [SECURITY.md](SECURITY.md).

## Project status

This is an independent, open-source hobby project originally developed for personal use and subsequently shared publicly. It is not presented as a finished product and makes no guarantee of completeness, reliability, or security. The software is provided as-is under the MIT License.

## Features

- Identifies the authenticated Discord account.
- Enumerates accessible servers and available direct-message (DM) and group direct-message (GDM) scopes.
- Searches for messages containing attachments authored by the authenticated account.
- Supports current DM/GDM channel-history traversal when channel search is unavailable.
- Supports global private-history search for older or hidden conversations that Discord still exposes to the account.
- Filters scan results by exact file extensions and supports configurable parallel scope scanning.
- Indexes filenames, extensions, sizes, attachment URLs, message URLs, message context, timestamps, server/channel identities and account metadata.
- Stores attachment records locally in IndexedDB with separate account libraries.
- Deduplicates records using a deterministic key composed of message identity and canonical attachment URL.
- Provides filename, extension, server/DM and message-context search, pagination, original-file/message links and local library deletion controls.

The extension indexes metadata and URLs rather than downloading and archiving every attachment binary. Deleting local library records does not delete messages or files from Discord.

## Installation

1. Extract the extension folder.
2. Open `chrome://extensions` in a Chromium browser (Chrome 102 or newer).
3. Enable Developer mode.
4. Choose **Load unpacked**.
5. Select the `Discord-File-Finder` extension directory.

## Usage

1. Open the extension popup and enter your own Discord session credential in the temporary password-style field.
2. Clear the clipboard and any clipboard history containing the credential, as described in `SECURITY.md`.
3. Select **OPEN SCAN SETUP**.
4. Choose servers, All private history, or the available current DM/GDM scopes. Select individual servers if required.
5. Enter exact file extensions, or leave the field empty / enter `ALL` to scan every attachment extension. Choose the parallel scan level.
6. Select **START SCAN** and keep the scanner tab open until completion or STOP.
7. Close the scanner tab after use, then open **Library** to search the indexed records.

## All private history

When enabled, **All private history** is not limited to the channels currently enumerated by `/users/@me/channels`. It searches private messages authored by the authenticated account that contain files, using Discord's cursor-based global private-message search. The legacy global search surface is used when the modern route is unavailable; its pagination uses snowflake `max_id` rather than a fixed offset ceiling. Returned channel metadata is reused, and unresolved channel identities are resolved where possible.

Older or hidden conversations, including conversations with people who are no longer current friends, are included when Discord returns them to the authenticated account. Deleted or inaccessible history is outside the scanner's scope.

All private history supersedes the Current DMs and Current Group DMs switches to avoid duplicate scanning. Disable it to scan only currently enumerated private channels.

The request engine negotiates supported API versions for the relevant search and enumeration surfaces. Failure of optional current-DM enumeration does not invalidate independent server or global-private scanning. The engine uses bounded retries, respects rate-limit responses, checks pagination progress and aborts in-flight requests on STOP. A scan with failed selected scopes reports the failures rather than an unqualified success.

## Local data and privacy

The extension is designed to operate locally apart from the Discord API requests required for scanning. The attachment index is stored in IndexedDB. The credential is transferred temporarily through a nonce-bound session handoff, removed from temporary storage before authentication, and retained in the active scanner context only as required for the scan. The design does not include a cloud backend, analytics, telemetry or third-party credential transport.

See `SECURITY.md` for the complete credential and data-security contract.

## License

Copyright (c) 2026 SkyNox. Distributed under the [MIT License](LICENSE).
