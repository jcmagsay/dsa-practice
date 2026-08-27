import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1065,
  slug: "index-pairs-of-a-string",
  title: "Index Pairs of a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/index-pairs-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
