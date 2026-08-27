import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1722,
  slug: "minimize-hamming-distance-after-swap-operations",
  title: "Minimize Hamming Distance After Swap Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
