import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2171,
  slug: "removing-minimum-number-of-magic-beans",
  title: "Removing Minimum Number of Magic Beans",
  difficulty: "medium",
  url: "https://leetcode.com/problems/removing-minimum-number-of-magic-beans/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
