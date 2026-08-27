import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2745,
  slug: "construct-the-longest-new-string",
  title: "Construct the Longest New String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-the-longest-new-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
