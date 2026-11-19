import { ConvexReactClient } from 'convex/react';
import { api } from '../../../Convex/convex/_generated/api';

const CONVEX_URL =
  process.env.EXPO_PUBLIC_CONVEX_URL || 'https://gregarious-puma-353.convex.cloud';

export const convex = new ConvexReactClient(CONVEX_URL, {
  unsavedChangesWarning: false,
});

export { api };
export type { Id, Doc } from '../../../Convex/convex/_generated/dataModel';
