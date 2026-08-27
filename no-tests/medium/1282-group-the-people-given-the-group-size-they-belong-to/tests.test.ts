import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1282,
  slug: "group-the-people-given-the-group-size-they-belong-to",
  title: "Group the People Given the Group Size They Belong To",
  difficulty: "medium",
  url: "https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
