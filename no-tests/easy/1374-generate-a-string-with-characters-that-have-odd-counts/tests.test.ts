import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1374,
  slug: "generate-a-string-with-characters-that-have-odd-counts",
  title: "Generate a String With Characters That Have Odd Counts",
  difficulty: "easy",
  url: "https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
