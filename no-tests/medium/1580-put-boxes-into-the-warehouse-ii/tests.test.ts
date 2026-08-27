import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1580,
  slug: "put-boxes-into-the-warehouse-ii",
  title: "Put Boxes Into the Warehouse II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
