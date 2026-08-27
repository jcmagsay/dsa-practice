import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 930,
  slug: "binary-subarrays-with-sum",
  title: "Binary Subarrays With Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-subarrays-with-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
