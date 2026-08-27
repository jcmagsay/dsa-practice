# 2694. Event Emitter

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/event-emitter/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design an EventEmitter class. This interface is similar (but with some differences) to the one
found in Node.js or the Event Target interface of the DOM. The EventEmitter should allow for
subscribing to events and emitting them.

Your EventEmitter class should have the following two methods:

- subscribe - This method takes in two arguments: the name of an event as a string and a callback
  function. This callback function will later be called when the event is emitted.
  An event should be able to have multiple listeners for the same event. When emitting an event
  with multiple callbacks, each should be called in the order in which they were subscribed.
  An array of results should be returned. You can assume no callbacks passed to subscribe are
  referentially identical.
  The subscribe method should also return an object with an unsubscribe method that enables the
  user to unsubscribe. When it is called, the callback should be removed from the list of
  subscriptions and undefined should be returned.
- emit - This method takes in two arguments: the name of an event as a string and an optional
  array of arguments that will be passed to the callback(s). If there are no callbacks subscribed
  to the given event, return an empty array. Otherwise, return an array of the results of all
  callback calls in the order they were subscribed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2694
bun fullcheck 2694
```
