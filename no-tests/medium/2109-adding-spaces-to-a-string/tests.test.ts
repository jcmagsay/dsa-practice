import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2109,
  slug: "adding-spaces-to-a-string",
  title: "Adding Spaces to a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/adding-spaces-to-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
