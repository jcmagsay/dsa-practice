import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 964,
  slug: "least-operators-to-express-number",
  title: "Least Operators to Express Number",
  difficulty: "hard",
  url: "https://leetcode.com/problems/least-operators-to-express-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
