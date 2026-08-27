import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1157,
  slug: "online-majority-element-in-subarray",
  title: "Online Majority Element In Subarray",
  difficulty: "hard",
  url: "https://leetcode.com/problems/online-majority-element-in-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
