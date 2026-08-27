import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1487,
  slug: "making-file-names-unique",
  title: "Making File Names Unique",
  difficulty: "medium",
  url: "https://leetcode.com/problems/making-file-names-unique/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
