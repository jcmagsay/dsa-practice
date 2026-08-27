import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 841,
  slug: "keys-and-rooms",
  title: "Keys and Rooms",
  difficulty: "medium",
  url: "https://leetcode.com/problems/keys-and-rooms/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
