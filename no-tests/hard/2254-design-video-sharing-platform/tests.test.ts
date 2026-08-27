import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2254,
  slug: "design-video-sharing-platform",
  title: "Design Video Sharing Platform",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-video-sharing-platform/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
