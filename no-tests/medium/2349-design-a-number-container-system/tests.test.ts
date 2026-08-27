import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2349,
  slug: "design-a-number-container-system",
  title: "Design a Number Container System",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-a-number-container-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
