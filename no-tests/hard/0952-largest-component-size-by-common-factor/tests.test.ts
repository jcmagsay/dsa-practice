import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 952,
  slug: "largest-component-size-by-common-factor",
  title: "Largest Component Size by Common Factor",
  difficulty: "hard",
  url: "https://leetcode.com/problems/largest-component-size-by-common-factor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
