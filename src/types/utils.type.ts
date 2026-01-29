export type StrictOmit<T, K extends keyof T> = {
  [P in Exclude<keyof T, K>]: T[P];
};
export type StrictPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
