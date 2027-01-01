# VIREW

Arabic-first, responsive dark-glass social platform starter.

## Current state
This first commit is a front-end preview, not a production social network. It includes the responsive design system, feed/story preview, suggested profiles and communities, demo likes/saves/follows, local demo post creation, and a login/signup UI shell with guest-preview entry.

## Security decisions
- Never collect, display, email, log, or forward users' plaintext passwords to the platform owner. Owners must not be able to read passwords.
- Production authentication must be implemented server-side with a vetted auth provider or carefully reviewed backend. Passwords must be securely hashed (Argon2id/bcrypt via a trusted implementation), rate-limited, and never stored in browser storage.
- User discovery and typo suggestions must use usernames and display names only. Passwords are secrets and must never be used to find or identify another account.
- Username confirmation may show a small set of public candidates (username, display name, public avatar) only.
- Owner privileges must be assigned server-side from a protected allowlist or trusted app metadata, never from editable browser state or profile fields.
- Login alerts may show username, timestamp and limited device/session metadata; never passwords.
- Session management should support listing and revoking a user's own sessions. Never expose session tokens.
- Group chat must check membership and permissions on every read/write.

## Planned modules
1. Core: secure username/password authentication, guest access, profiles, session management.
2. Social: posts, media, stories, likes, comments, follows.
3. Messenger: direct messages, group chats, channels and realtime delivery.
4. Watch: short videos and long-form video player.
5. Communities: membership, discussions, polls and moderation.
6. Creator: publishing studio and analytics.
7. Settings: privacy, security, appearance, notifications, chat, media quality and storage.

## Production backend checklist
Implement database schema and row-level security, secure auth endpoints, recovery flow, login security events, session revocation, username suggestion endpoint, group membership checks, upload validation and abuse controls before public launch.

## Run
Open index.html in a modern browser or serve this directory with a static web server. The interface has no required JS framework or icon CDN dependency. The preview is not production authentication and demo interactions are local only.