import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 947,
  slug: "most-stones-removed-with-same-row-or-column",
  title: "Most Stones Removed with Same Row or Column",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
