import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 658,
  slug: "find-k-closest-elements",
  title: "Find K Closest Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-k-closest-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
