import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2023,
  slug: "number-of-pairs-of-strings-with-concatenation-equal-to-target",
  title: "Number of Pairs of Strings With Concatenation Equal to Target",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
