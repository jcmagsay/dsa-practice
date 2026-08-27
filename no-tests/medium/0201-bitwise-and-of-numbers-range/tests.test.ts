import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 201,
  slug: "bitwise-and-of-numbers-range",
  title: "Bitwise AND of Numbers Range",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bitwise-and-of-numbers-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
