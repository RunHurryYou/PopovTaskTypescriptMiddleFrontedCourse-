export interface IData {
    id: string,
    title: string,
    body: string
}

export interface INormalizedData {
  byId: Record<string, IData>;
  allIds: string[];
}