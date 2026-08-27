import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2282,
  slug: "number-of-people-that-can-be-seen-in-a-grid",
  title: "Number of People That Can Be Seen in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
