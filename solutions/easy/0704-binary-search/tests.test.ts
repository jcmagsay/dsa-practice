import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 704,
  slug: "binary-search",
  title: "Binary Search",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-search/",
  solve,
  tests: {
    obvious: [
      { name: "target present", input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
    ],
    edgeCases: [
      { name: "target absent", input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { name: "single match", input: [[5], 5], expected: 0 },
      { name: "single miss", input: [[5], -5], expected: -1 },
    ],
  },
};
DsaSolutions.register(s);
