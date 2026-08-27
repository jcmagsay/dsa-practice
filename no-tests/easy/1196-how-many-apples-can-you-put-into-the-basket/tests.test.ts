import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1196,
  slug: "how-many-apples-can-you-put-into-the-basket",
  title: "How Many Apples Can You Put into the Basket",
  difficulty: "easy",
  url: "https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
