import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2650,
  slug: "design-cancellable-function",
  title: "Design Cancellable Function",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-cancellable-function/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
