import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 474,
  slug: "ones-and-zeroes",
  title: "Ones and Zeroes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ones-and-zeroes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
