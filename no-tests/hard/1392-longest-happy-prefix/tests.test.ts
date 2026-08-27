import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1392,
  slug: "longest-happy-prefix",
  title: "Longest Happy Prefix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-happy-prefix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
