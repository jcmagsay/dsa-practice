import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1049,
  slug: "last-stone-weight-ii",
  title: "Last Stone Weight II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/last-stone-weight-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
