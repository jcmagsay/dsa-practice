import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 351,
  slug: "android-unlock-patterns",
  title: "Android Unlock Patterns",
  difficulty: "medium",
  url: "https://leetcode.com/problems/android-unlock-patterns/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
