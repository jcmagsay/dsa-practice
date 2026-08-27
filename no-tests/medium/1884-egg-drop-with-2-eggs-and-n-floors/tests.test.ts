import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1884,
  slug: "egg-drop-with-2-eggs-and-n-floors",
  title: "Egg Drop With 2 Eggs and N Floors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
