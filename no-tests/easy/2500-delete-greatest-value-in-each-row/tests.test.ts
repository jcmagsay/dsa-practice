import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2500,
  slug: "delete-greatest-value-in-each-row",
  title: "Delete Greatest Value in Each Row",
  difficulty: "easy",
  url: "https://leetcode.com/problems/delete-greatest-value-in-each-row/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
