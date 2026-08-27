import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { listFrom, listValues } from "../../../structures/List.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 2,
  slug: "add-two-numbers",
  title: "Add Two Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-two-numbers/",
  solve,
  normalize: listValues,
  tests: {
    obvious: [
      {
        name: "adds equal-length lists",
        input: [listFrom([2, 4, 3]), listFrom([5, 6, 4])],
        expected: listFrom([7, 0, 8]),
      },
      {
        name: "adds two short lists without carry",
        input: [listFrom([1, 2]), listFrom([3, 4])],
        expected: listFrom([4, 6]),
      },
      {
        name: "adds zero to a digit",
        input: [listFrom([0]), listFrom([7])],
        expected: listFrom([7]),
      },
      {
        name: "creates a new digit from carry",
        input: [listFrom([5, 5]), listFrom([5, 5])],
        expected: listFrom([0, 1, 1]),
      },
      {
        name: "preserves a number when adding zero",
        input: [listFrom([1, 8]), listFrom([0])],
        expected: listFrom([1, 8]),
      },
    ],
    edgeCases: [
      {
        name: "carries through digits",
        input: [listFrom([9, 9, 9, 9, 9, 9, 9]), listFrom([9, 9, 9, 9])],
        expected: listFrom([8, 9, 9, 9, 0, 0, 0, 1]),
      },
      {
        name: "zero plus zero",
        input: [listFrom([0]), listFrom([0])],
        expected: listFrom([0]),
      },
      {
        name: "different lengths",
        input: [listFrom([2, 4]), listFrom([5])],
        expected: listFrom([7, 4]),
      },
      {
        name: "single digits produce final carry",
        input: [listFrom([9]), listFrom([1])],
        expected: listFrom([0, 1]),
      },
      {
        name: "carry propagates through longer second list",
        input: [listFrom([1]), listFrom([9, 9, 9])],
        expected: listFrom([0, 0, 0, 1]),
      },
    ],
  },
};
DsaSolutions.register(s);
