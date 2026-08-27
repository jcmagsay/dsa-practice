import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1728,
  slug: "cat-and-mouse-ii",
  title: "Cat and Mouse II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/cat-and-mouse-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
