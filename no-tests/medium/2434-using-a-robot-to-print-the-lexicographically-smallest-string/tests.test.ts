import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2434,
  slug: "using-a-robot-to-print-the-lexicographically-smallest-string",
  title: "Using a Robot to Print the Lexicographically Smallest String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
