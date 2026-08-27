import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 898,
  slug: "bitwise-ors-of-subarrays",
  title: "Bitwise ORs of Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bitwise-ors-of-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
