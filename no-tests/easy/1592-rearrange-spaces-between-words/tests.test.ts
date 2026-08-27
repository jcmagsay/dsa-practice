import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1592,
  slug: "rearrange-spaces-between-words",
  title: "Rearrange Spaces Between Words",
  difficulty: "easy",
  url: "https://leetcode.com/problems/rearrange-spaces-between-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
