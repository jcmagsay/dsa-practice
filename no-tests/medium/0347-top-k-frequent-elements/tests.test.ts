import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 347,
  slug: "top-k-frequent-elements",
  title: "Top K Frequent Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/top-k-frequent-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
