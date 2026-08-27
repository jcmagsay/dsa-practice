import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2083,
  slug: "substrings-that-begin-and-end-with-the-same-letter",
  title: "Substrings That Begin and End With the Same Letter",
  difficulty: "medium",
  url: "https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
