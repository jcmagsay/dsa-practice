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
    ],
  },
};
DsaSolutions.register(s);
