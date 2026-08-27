import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2666,
  slug: "allow-one-function-call",
  title: "Allow One Function Call",
  difficulty: "easy",
  url: "https://leetcode.com/problems/allow-one-function-call/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
