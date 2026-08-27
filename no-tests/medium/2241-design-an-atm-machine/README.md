# 2241. Design an ATM Machine

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-an-atm-machine/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an ATM machine that stores banknotes of 5 denominations: 20, 50, 100, 200, and
500 dollars. Initially the ATM is empty. The user can use the machine to deposit or
withdraw any amount of money.

When withdrawing, the machine prioritizes using banknotes of larger values.

- For example, if you want to withdraw $300 and there are 2 $50 banknotes, 1 $100 banknote,
  and 1 $200 banknote, then the machine will use the $100 and $200 banknotes.
- However, if you try to withdraw $600 and there are 3 $200 banknotes and 1 $500 banknote,
  then the withdraw request will be rejected because the machine will first try to use the
  $500 banknote and then be unable to use banknotes to complete the remaining $100. Note
  that the machine is not allowed to use the $200 banknotes instead of the $500 banknote.

Implement the ATM class:

- ATM() Initializes the ATM object.
- void deposit(int[] banknotesCount) Deposits new banknotes in the order $20, $50, $100,
  $200, and $500.
- int[] withdraw(int amount) Returns an array of length 5 of the number of banknotes that
  will be handed to the user in the order $20, $50, $100, $200, and $500, and update the
  number of banknotes in the ATM after withdrawing. Returns [-1] if it is not possible (do
  not withdraw any banknotes in this case).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2241
bun fullcheck 2241
```
