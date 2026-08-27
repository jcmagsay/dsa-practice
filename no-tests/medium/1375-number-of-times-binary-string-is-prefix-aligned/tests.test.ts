import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1375,
  slug: "number-of-times-binary-string-is-prefix-aligned",
  title: "Number of Times Binary String Is Prefix-Aligned",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
