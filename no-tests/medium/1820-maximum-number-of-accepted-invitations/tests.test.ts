import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1820,
  slug: "maximum-number-of-accepted-invitations",
  title: "Maximum Number of Accepted Invitations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-accepted-invitations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
