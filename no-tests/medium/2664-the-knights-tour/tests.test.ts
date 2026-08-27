import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2664,
  slug: "the-knights-tour",
  title: "The Knight’s Tour",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-knights-tour/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
