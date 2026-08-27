import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 880,
  slug: "decoded-string-at-index",
  title: "Decoded String at Index",
  difficulty: "medium",
  url: "https://leetcode.com/problems/decoded-string-at-index/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
