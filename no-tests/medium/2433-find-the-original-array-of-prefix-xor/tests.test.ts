import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2433,
  slug: "find-the-original-array-of-prefix-xor",
  title: "Find The Original Array of Prefix Xor",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-original-array-of-prefix-xor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
