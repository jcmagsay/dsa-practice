import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1016,
  slug: "binary-string-with-substrings-representing-1-to-n",
  title: "Binary String With Substrings Representing 1 To N",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
