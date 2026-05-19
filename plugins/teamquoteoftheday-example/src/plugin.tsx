import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';

import { rootRouteRef } from './routes';

export const page = PageBlueprint.make({
  params: {
    path: '/teamquoteoftheday-example',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/QuotePage').then(m => (
        <m.QuotePage />
      )),
  },
});

export const teamquoteofthedayExamplePlugin = createFrontendPlugin({
  pluginId: 'teamquoteoftheday-example',
  extensions: [page],
  routes: {
    root: rootRouteRef,
  }
});
