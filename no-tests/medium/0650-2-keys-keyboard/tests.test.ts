import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 650,
  slug: "2-keys-keyboard",
  title: "2 Keys Keyboard",
  difficulty: "medium",
  url: "https://leetcode.com/problems/2-keys-keyboard/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
