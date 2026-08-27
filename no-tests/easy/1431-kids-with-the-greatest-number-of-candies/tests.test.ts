import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1431,
  slug: "kids-with-the-greatest-number-of-candies",
  title: "Kids With the Greatest Number of Candies",
  difficulty: "easy",
  url: "https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
