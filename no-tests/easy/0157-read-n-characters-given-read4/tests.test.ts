import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 157,
  slug: "read-n-characters-given-read4",
  title: "Read N Characters Given Read4",
  difficulty: "easy",
  url: "https://leetcode.com/problems/read-n-characters-given-read4/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
