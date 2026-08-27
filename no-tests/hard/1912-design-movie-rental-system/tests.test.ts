import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1912,
  slug: "design-movie-rental-system",
  title: "Design Movie Rental System",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-movie-rental-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
