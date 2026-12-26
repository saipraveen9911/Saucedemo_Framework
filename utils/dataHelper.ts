import * as fs from "fs";

export function jsonfile(path: string) {
  const file = fs.readFileSync(path);
  const data = JSON.parse(file);

  return data;
}
