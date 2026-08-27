import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2960,
  slug: "count-tested-devices-after-test-operations",
  title: "Count Tested Devices After Test Operations",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-tested-devices-after-test-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
