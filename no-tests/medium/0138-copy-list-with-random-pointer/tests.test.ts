import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 138,
  slug: "copy-list-with-random-pointer",
  title: "Copy List with Random Pointer",
  difficulty: "medium",
  url: "https://leetcode.com/problems/copy-list-with-random-pointer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
