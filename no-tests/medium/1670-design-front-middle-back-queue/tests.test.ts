import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1670,
  slug: "design-front-middle-back-queue",
  title: "Design Front Middle Back Queue",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-front-middle-back-queue/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
