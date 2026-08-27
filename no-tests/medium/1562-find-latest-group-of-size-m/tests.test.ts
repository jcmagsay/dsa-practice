import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1562,
  slug: "find-latest-group-of-size-m",
  title: "Find Latest Group of Size M",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-latest-group-of-size-m/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
