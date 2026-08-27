import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2127,
  slug: "maximum-employees-to-be-invited-to-a-meeting",
  title: "Maximum Employees to Be Invited to a Meeting",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
