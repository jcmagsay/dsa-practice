import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 604,
  slug: "design-compressed-string-iterator",
  title: "Design Compressed String Iterator",
  difficulty: "easy",
  url: "https://leetcode.com/problems/design-compressed-string-iterator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
