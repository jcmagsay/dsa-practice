import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 158,
  slug: "read-n-characters-given-read4-ii-call-multiple-times",
  title: "Read N Characters Given read4 II - Call Multiple Times",
  difficulty: "hard",
  url: "https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
