import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1388,
  slug: "pizza-with-3n-slices",
  title: "Pizza With 3n Slices",
  difficulty: "hard",
  url: "https://leetcode.com/problems/pizza-with-3n-slices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
