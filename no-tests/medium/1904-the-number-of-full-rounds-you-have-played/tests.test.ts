import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1904,
  slug: "the-number-of-full-rounds-you-have-played",
  title: "The Number of Full Rounds You Have Played",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
