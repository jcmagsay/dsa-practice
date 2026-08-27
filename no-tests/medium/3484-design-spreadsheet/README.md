# 3484. Design Spreadsheet

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-spreadsheet/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A spreadsheet is a grid with 26 columns (labeled from 'A' to 'Z') and a given number
of rows. Each cell in the spreadsheet can hold an integer value between 0 and 105.

Implement the Spreadsheet class:

- Spreadsheet(int rows) Initializes a spreadsheet with 26 columns (labeled 'A' to 'Z')
  and the specified number of rows. All cells are initially set to 0.
- void setCell(String cell, int value) Sets the value of the specified cell. The cell
  reference is provided in the format "AX" (e.g., "A1", "B10"), where the letter represents
  the column (from 'A' to 'Z') and the number represents a 1-indexed row.
- void resetCell(String cell) Resets the specified cell to 0.
- int getValue(String formula) Evaluates a formula of the form "=X+Y", where X and Y are
  either cell references or non-negative integers, and returns the computed sum.

Note: If getValue references a cell that has not been explicitly set using setCell, its
value is considered 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3484
bun fullcheck 3484
```
