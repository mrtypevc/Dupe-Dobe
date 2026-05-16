# Security Specification - dupe dobe

## Data Invariants
1. A **User** profile can only be created with a `userId` matching the authenticated user. Usernames must be unique (validated by client, but protected by rules).
2. A **Post** must belong to the creator (`userId` matches `auth.uid`). Once created, `userId` is immutable.
3. A **Chat** requires the current user to be a participant.
4. A **Message** can only be sent by a participant of the parent `Chat`.

## The "Dirty Dozen" Payloads (Denial Expected)
1. **Identity Spoofing**: Creating a user profile for a different UID.
2. **Resource Poisoning**: Shifting a post's `userId` to someone else's during update.
3. **Ghost Post**: Creating a post with a 2MB caption string.
4. **Time Travel**: Setting `createdAt` to a future date instead of `request.time`.
5. **Privilege Escalation**: Attempting to set `isCreator: true` on own profile without permission.
6. **Orphaned Message**: Writing to `/chats/unknown/messages/id`.
7. **Unauthorized Read**: Reading a private chat where user is not in `participants`.
8. **Malicious Delete**: Deleting someone else's post.
9. **Spamming Reactions**: Incrementing `likesCount` by 5000 in one update.
10. **Data Injection**: Adding a `malicious_field` to a Post that isn't in schema.
11. **Story Lifecycle Bypass**: Updating an expired story beyond its 24h window.
12. **Chat Injection**: Adding oneself to a private chat participants list.

## Test Runner (Conceptual logic)
All above payloads MUST return `PERMISSION_DENIED`.
