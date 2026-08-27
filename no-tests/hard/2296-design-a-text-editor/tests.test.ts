import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2296,
  slug: "design-a-text-editor",
  title: "Design a Text Editor",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-a-text-editor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
