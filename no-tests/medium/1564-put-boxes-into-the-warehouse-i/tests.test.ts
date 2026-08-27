import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1564,
  slug: "put-boxes-into-the-warehouse-i",
  title: "Put Boxes Into the Warehouse I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/put-boxes-into-the-warehouse-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
