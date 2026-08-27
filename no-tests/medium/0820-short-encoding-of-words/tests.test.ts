import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 820,
  slug: "short-encoding-of-words",
  title: "Short Encoding of Words",
  difficulty: "medium",
  url: "https://leetcode.com/problems/short-encoding-of-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
