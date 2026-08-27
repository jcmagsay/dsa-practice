import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1476,
  slug: "subrectangle-queries",
  title: "Subrectangle Queries",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subrectangle-queries/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
