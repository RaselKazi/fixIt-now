export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type ID = string;

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};

export type ValueOf<T> = T[keyof T];
