import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2491,
  slug: "divide-players-into-teams-of-equal-skill",
  title: "Divide Players Into Teams of Equal Skill",
  difficulty: "medium",
  url: "https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
