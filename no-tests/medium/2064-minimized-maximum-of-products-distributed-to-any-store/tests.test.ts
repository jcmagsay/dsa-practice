import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2064,
  slug: "minimized-maximum-of-products-distributed-to-any-store",
  title: "Minimized Maximum of Products Distributed to Any Store",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
