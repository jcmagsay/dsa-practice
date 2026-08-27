import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2806,
  slug: "account-balance-after-rounded-purchase",
  title: "Account Balance After Rounded Purchase",
  difficulty: "easy",
  url: "https://leetcode.com/problems/account-balance-after-rounded-purchase/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
