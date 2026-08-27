import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1108,
  slug: "defanging-an-ip-address",
  title: "Defanging an IP Address",
  difficulty: "easy",
  url: "https://leetcode.com/problems/defanging-an-ip-address/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
