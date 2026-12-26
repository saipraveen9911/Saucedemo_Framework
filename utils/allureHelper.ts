import * as allure from "allure-js-commons";

export type AllureSeverity =
  | "blocker"
  | "critical"
  | "normal"
  | "minor"
  | "trivial";

export interface AllureMeta {
  epic: string;
  feature: string;
  story: string;
  severity: AllureSeverity;
  owner: string;
  description: string;
}

export async function setAllureMeta(meta: AllureMeta): Promise<void> {
  await allure.epic(meta.epic);
  await allure.feature(meta.feature);
  await allure.story(meta.story);
  await allure.severity(meta.severity);
  await allure.owner(meta.owner);
  await allure.description(meta.description);
}