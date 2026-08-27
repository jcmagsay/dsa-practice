import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2698,
  slug: "find-the-punishment-number-of-an-integer",
  title: "Find the Punishment Number of an Integer",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-punishment-number-of-an-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
