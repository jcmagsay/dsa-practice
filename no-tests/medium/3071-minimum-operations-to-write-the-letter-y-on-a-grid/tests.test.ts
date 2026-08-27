import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3071,
  slug: "minimum-operations-to-write-the-letter-y-on-a-grid",
  title: "Minimum Operations to Write the Letter Y on a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
