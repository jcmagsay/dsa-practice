import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 929,
  slug: "unique-email-addresses",
  title: "Unique Email Addresses",
  difficulty: "easy",
  url: "https://leetcode.com/problems/unique-email-addresses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
