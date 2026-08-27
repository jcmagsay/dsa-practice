import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1618,
  slug: "maximum-font-to-fit-a-sentence-in-a-screen",
  title: "Maximum Font to Fit a Sentence in a Screen",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
