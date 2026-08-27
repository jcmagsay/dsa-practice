import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 675,
  slug: "cut-off-trees-for-golf-event",
  title: "Cut Off Trees for Golf Event",
  difficulty: "hard",
  url: "https://leetcode.com/problems/cut-off-trees-for-golf-event/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
