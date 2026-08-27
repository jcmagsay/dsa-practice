import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2214,
  slug: "minimum-health-to-beat-game",
  title: "Minimum Health to Beat Game",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-health-to-beat-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
