import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';

import { rootRouteRef } from './routes';

export const page = PageBlueprint.make({
  params: {
    path: '/todolist-example',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/TodoPage').then(m => (
        <m.TodoPage />
      )),
  },
});

export const todolistExamplePlugin = createFrontendPlugin({
  pluginId: 'todolist-example',
  extensions: [page],
  routes: {
    root: rootRouteRef,
  }
});
