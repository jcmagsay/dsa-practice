import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1105,
  slug: "filling-bookcase-shelves",
  title: "Filling Bookcase Shelves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/filling-bookcase-shelves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
