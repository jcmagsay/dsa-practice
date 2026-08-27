import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2453,
  slug: "destroy-sequential-targets",
  title: "Destroy Sequential Targets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/destroy-sequential-targets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
