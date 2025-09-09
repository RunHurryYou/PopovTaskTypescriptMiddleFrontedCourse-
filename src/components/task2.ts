import { posts } from "../mocks/mock2";
import { IData, INormalizedData } from "../types/types2";


export const task2 = () => {
const normalizeData = (unnormalizedData: IData[]): INormalizedData => {
  return unnormalizedData.reduce<INormalizedData>(
    (acc, item) => ({
      byId: { ...acc.byId, [item.id]: item },
      allIds: [...acc.allIds, item.id],
    }),
    { byId: {}, allIds: [] }
  );
};

console.log(normalizeData(posts));
/**
 * {
 *    byId: {
 *      62e69d5a5458aac0ed320b35: { id: '...', title: '...', body: '...' },
 *      62e69d5a5458aac0ed320b1c: { id: '...', title: '...', body: '...' },
 *      ...
 *    },
 *    allIds: ['62e69d5a5458aac0ed320b35', '62e69d5a5458aac0ed320b1c', ...]
 * }
 */
};