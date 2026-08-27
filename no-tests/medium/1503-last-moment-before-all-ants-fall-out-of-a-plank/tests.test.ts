import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1503,
  slug: "last-moment-before-all-ants-fall-out-of-a-plank",
  title: "Last Moment Before All Ants Fall Out of a Plank",
  difficulty: "medium",
  url: "https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
