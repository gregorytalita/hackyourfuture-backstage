import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';

import { rootRouteRef } from './routes';

export const page = PageBlueprint.make({
  params: {
    path: '/incidentcounter-example',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/CounterPage').then(m => (
        <m.CounterPage />
      )),
  },
});

export const incidentcounterExamplePlugin = createFrontendPlugin({
  pluginId: 'incidentcounter-example',
  extensions: [page],
  routes: {
    root: rootRouteRef,
  }
});
