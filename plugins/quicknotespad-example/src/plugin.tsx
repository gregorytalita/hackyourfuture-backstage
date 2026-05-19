import {
  createFrontendPlugin,
  AppRootElementBlueprint,
} from '@backstage/frontend-plugin-api';
import { NotepadRoot } from './components/NotepadRoot';

const notepadElement = AppRootElementBlueprint.make({
  params: {
    element: <NotepadRoot />,
  },
});

export const quicknotespadExamplePlugin = createFrontendPlugin({
  pluginId: 'quicknotespad-example',
  extensions: [notepadElement],
});
