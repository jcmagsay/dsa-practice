import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3491,
  slug: "phone-number-prefix",
  title: "Phone Number Prefix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/phone-number-prefix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
