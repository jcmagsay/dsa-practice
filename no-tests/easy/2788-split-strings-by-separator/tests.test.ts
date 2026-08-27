import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2788,
  slug: "split-strings-by-separator",
  title: "Split Strings by Separator",
  difficulty: "easy",
  url: "https://leetcode.com/problems/split-strings-by-separator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
