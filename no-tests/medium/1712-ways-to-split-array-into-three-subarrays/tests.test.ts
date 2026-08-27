import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1712,
  slug: "ways-to-split-array-into-three-subarrays",
  title: "Ways to Split Array Into Three Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
