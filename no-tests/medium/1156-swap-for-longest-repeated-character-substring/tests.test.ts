import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1156,
  slug: "swap-for-longest-repeated-character-substring",
  title: "Swap For Longest Repeated Character Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/swap-for-longest-repeated-character-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
