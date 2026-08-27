import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 93,
  slug: "restore-ip-addresses",
  title: "Restore IP Addresses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/restore-ip-addresses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
