import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1702,
  slug: "maximum-binary-string-after-change",
  title: "Maximum Binary String After Change",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-binary-string-after-change/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
