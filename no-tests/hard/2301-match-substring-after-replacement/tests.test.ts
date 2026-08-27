import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2301,
  slug: "match-substring-after-replacement",
  title: "Match Substring After Replacement",
  difficulty: "hard",
  url: "https://leetcode.com/problems/match-substring-after-replacement/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
