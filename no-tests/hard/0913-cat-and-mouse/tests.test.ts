import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 913,
  slug: "cat-and-mouse",
  title: "Cat and Mouse",
  difficulty: "hard",
  url: "https://leetcode.com/problems/cat-and-mouse/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
