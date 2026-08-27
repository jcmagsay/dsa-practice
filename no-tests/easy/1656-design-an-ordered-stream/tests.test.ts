import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1656,
  slug: "design-an-ordered-stream",
  title: "Design an Ordered Stream",
  difficulty: "easy",
  url: "https://leetcode.com/problems/design-an-ordered-stream/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
