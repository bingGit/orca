# Optional server persona mode

Set ORCA_SOUL_BOT_IDS on the server process to a comma-separated list of bot UUIDs. Omit it for upstream behavior. Restart in an idle window. Matching bots use SOUL.md for identity and keep the existing routing label for tools. Set a clear identity in SOUL.md first. Reopen old sessions to refresh provider caches. This feature does not grant permissions.

## Release checks

Use the pinned package manager and frozen lockfile. Provide the verified native prebuild slot for linux-x64-glibc. Run bash tools/persona/check.sh from the repository root. To check an incoming tag first, set PERSONA_BASE to the current upstream tag and pass the incoming tag as the argument. Review any reported upstream changes before rebasing. Run the checks again after rebasing.

Use an isolated profile and loopback listener. Verify opt-in and default chat behavior on launch and rename, tool routing both ways, desktop reconnect, mobile relay and restart. Check the active build after reconnect. A managed desktop can replace a custom server. Keep the prior build and a matching profile snapshot before deployment.
