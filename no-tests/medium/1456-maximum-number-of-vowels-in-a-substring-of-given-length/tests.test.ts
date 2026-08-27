import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1456,
  slug: "maximum-number-of-vowels-in-a-substring-of-given-length",
  title: "Maximum Number of Vowels in a Substring of Given Length",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
