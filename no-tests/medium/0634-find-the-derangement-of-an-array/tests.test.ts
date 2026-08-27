import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 634,
  slug: "find-the-derangement-of-an-array",
  title: "Find the Derangement of An Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-derangement-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
