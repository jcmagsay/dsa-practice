import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 406,
  slug: "queue-reconstruction-by-height",
  title: "Queue Reconstruction by Height",
  difficulty: "medium",
  url: "https://leetcode.com/problems/queue-reconstruction-by-height/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
