import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 774,
  slug: "minimize-max-distance-to-gas-station",
  title: "Minimize Max Distance to Gas Station",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimize-max-distance-to-gas-station/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
