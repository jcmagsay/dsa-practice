import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 423,
  slug: "reconstruct-original-digits-from-english",
  title: "Reconstruct Original Digits from English",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reconstruct-original-digits-from-english/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
