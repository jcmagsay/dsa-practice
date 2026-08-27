import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 244,
  slug: "shortest-word-distance-ii",
  title: "Shortest Word Distance II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-word-distance-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
