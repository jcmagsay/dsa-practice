import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2327,
  slug: "number-of-people-aware-of-a-secret",
  title: "Number of People Aware of a Secret",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-people-aware-of-a-secret/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
