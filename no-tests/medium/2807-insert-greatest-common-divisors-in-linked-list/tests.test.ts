import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2807,
  slug: "insert-greatest-common-divisors-in-linked-list",
  title: "Insert Greatest Common Divisors in Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
