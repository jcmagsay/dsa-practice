import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2596,
  slug: "check-knight-tour-configuration",
  title: "Check Knight Tour Configuration",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-knight-tour-configuration/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
