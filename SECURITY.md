# Security

Discord File Finder v0.9.0 · SkyNox

## Credential risk and authorization

Discord File Finder uses a Discord user-session token to authenticate requests on behalf of the account that token authorizes. A valid token is a highly sensitive active credential that may permit broad authenticated access. Protect it with at least the same care as a password.

Use only your own Discord account and credential. Never share the token or place it in chats, issue trackers, screenshots, logs, terminals, AI prompts, unrelated websites or applications. Use only a copy of the extension and a local environment you trust.

## OBTAINING YOUR OWN TOKEN — HIGH-RISK STEP

Only do this on a Discord account that belongs to you and only if you understand what you are exposing.

In the Discord web application, while logged into your own account, browser developer tools can expose authenticated application state. In Chromium-based browsers this is typically inspected through **F12 / Developer Tools → Application → Local Storage → the Discord origin**, where application data can be searched for authentication-related values such as `token`.

The exact Discord client implementation may change. Do not blindly copy unrelated values.

**The value you are looking for is an active account credential. Once copied, it is no longer protected by the browser UI. Anyone or anything that receives it may be able to act with the authority granted to that authenticated session while the credential remains valid.**

Never obtain or use another person's token.

## Credential lifecycle and trust boundaries

The v0.9.0 implementation is designed to:

- Accept the token through the popup's temporary password-style input.
- Pass it to the scanner through a one-time `chrome.storage.session` handoff bound to a random nonce and a 60-second validity window. The scanner removes the stored handoff immediately after reading it, before authenticating, and checks the nonce, version and age.
- Keep the token in the running scanner context for authenticated requests to Discord.
- Use the token as the Authorization credential only for intended Discord API requests.
- Store attachment and message metadata in the local IndexedDB library, separate from authentication material.
- Avoid persistent token storage, third-party credential transmission and raw-token logging or UI exposure.
- Release global token and API-base references and remove the temporary handoff on scan completion, STOP or ERROR, and clear authentication references on page exit.

All private history uses Discord's authenticated private-message search surfaces and channel metadata resolution. It processes only history returned to the authenticated account. The local index contains metadata, attachment URLs, message URLs and message context; protect access to it as personal account data.

## Clipboard and runtime memory

The popup attempts to overwrite the clipboard after the handoff. This is best-effort cleanup, not removal from clipboard history or third-party clipboard managers.

Immediately after pasting the token:

- Overwrite the clipboard with non-sensitive text.
- Remove the token from operating-system clipboard history and any third-party clipboard manager.
- Remove any notes, screenshots or other copies containing the token.

The active scanner necessarily holds usable authentication material in JavaScript memory during authentication and scanning. Dropping references and closing the scanner context does not guarantee cryptographic memory zeroization. Browser compromise, malicious extensions, compromised developer tools, debugging instrumentation, memory inspection or hostile local software can expose the credential.

Use only a trusted machine and browser profile. Close the scanner tab after use. Cleanup cannot invalidate a credential that was previously exposed.

## Mandatory SHA-256 integrity verification

Before using the extension, verify the SHA-256 checksum of every file listed in [SHA256SUMS.md](SHA256SUMS.md) against the manifest published in the official GitHub repository. All checksums must match exactly. Do not use a copy with missing files or mismatched checksums.

Performing this verification is the user's responsibility. Users who choose to skip it do so at their own risk.

The source is publicly available for independent inspection. A matching checksum establishes file integrity, not security. The manifest excludes its own checksum.

## Suspected credential exposure

Stop using the copied credential and invalidate the affected Discord session through the available account/session controls. Re-authenticate only from a trusted environment. The absence of visible account abuse does not establish that the credential remains private.

## Operator responsibility and warranty

The person executing the extension is responsible for protecting their credential and deciding whether to trust the software and local environment.

The project is provided under the MIT License without warranty. It does not provide account or credential recovery, compromise remediation or a guarantee that the local environment is secure. See `LICENSE`.
