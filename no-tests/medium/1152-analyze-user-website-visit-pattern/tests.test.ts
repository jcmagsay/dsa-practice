import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1152,
  slug: "analyze-user-website-visit-pattern",
  title: "Analyze User Website Visit Pattern",
  difficulty: "medium",
  url: "https://leetcode.com/problems/analyze-user-website-visit-pattern/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
