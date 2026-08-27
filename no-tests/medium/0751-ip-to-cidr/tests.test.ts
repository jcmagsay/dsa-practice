import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 751,
  slug: "ip-to-cidr",
  title: "IP to CIDR",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ip-to-cidr/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
