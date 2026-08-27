# 1797. Design Authentication Manager

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-authentication-manager/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an authentication system that works with authentication tokens. For each session,
the user will receive a new authentication token that will expire timeToLive seconds after
the currentTime. If the token is renewed, the expiry time will be extended to expire
timeToLive seconds after the (potentially different) currentTime.

Implement the AuthenticationManager class:

- AuthenticationManager(int timeToLive) constructs the AuthenticationManager and sets the
  timeToLive.
- generate(string tokenId, int currentTime) generates a new token with the given tokenId
  at the given currentTime in seconds.
- renew(string tokenId, int currentTime) renews the unexpired token with the given tokenId
  at the given currentTime in seconds. If there are no unexpired tokens with the given
  tokenId, the request is ignored, and nothing happens.
- countUnexpiredTokens(int currentTime) returns the number of unexpired tokens at the
  given currentTime.

Note that if a token expires at time t, and another action happens on time t (renew or
countUnexpiredTokens), the expiration takes place before the other actions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1797
bun fullcheck 1797
```
