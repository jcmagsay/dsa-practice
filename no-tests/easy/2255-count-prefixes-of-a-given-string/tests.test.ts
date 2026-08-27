import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2255,
  slug: "count-prefixes-of-a-given-string",
  title: "Count Prefixes of a Given String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-prefixes-of-a-given-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
