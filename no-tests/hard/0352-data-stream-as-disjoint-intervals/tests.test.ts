import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 352,
  slug: "data-stream-as-disjoint-intervals",
  title: "Data Stream as Disjoint Intervals",
  difficulty: "hard",
  url: "https://leetcode.com/problems/data-stream-as-disjoint-intervals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
