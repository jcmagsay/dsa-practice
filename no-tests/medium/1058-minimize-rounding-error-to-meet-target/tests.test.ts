import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1058,
  slug: "minimize-rounding-error-to-meet-target",
  title: "Minimize Rounding Error to Meet Target",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-rounding-error-to-meet-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
