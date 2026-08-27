import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1017,
  slug: "convert-to-base-2",
  title: "Convert to Base -2",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-to-base-2/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
