import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2380,
  slug: "time-needed-to-rearrange-a-binary-string",
  title: "Time Needed to Rearrange a Binary String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
