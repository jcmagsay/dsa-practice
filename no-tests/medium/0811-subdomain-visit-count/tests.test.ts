import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 811,
  slug: "subdomain-visit-count",
  title: "Subdomain Visit Count",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subdomain-visit-count/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
