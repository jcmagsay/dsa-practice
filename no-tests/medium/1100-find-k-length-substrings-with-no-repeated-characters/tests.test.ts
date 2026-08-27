import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1100,
  slug: "find-k-length-substrings-with-no-repeated-characters",
  title: "Find K-Length Substrings With No Repeated Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
