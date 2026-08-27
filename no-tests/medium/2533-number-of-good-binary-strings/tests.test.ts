import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2533,
  slug: "number-of-good-binary-strings",
  title: "Number of Good Binary Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-good-binary-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
