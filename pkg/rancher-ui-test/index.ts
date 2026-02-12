/*import { importTypes } from '@rancher/auto-import';
import { IPlugin } from '@shell/core/types';

// Init the package
export default function(plugin: IPlugin): void {
  // Auto-import model, detail, edit from the folders
  importTypes(plugin);

  // Provide plugin metadata from package.json
  plugin.metadata = require('./package.json');

  // Load a product
  // plugin.addProduct(require('./product'));
}*/
/*
import { importTypes } from '@rancher/auto-import';
import { IPlugin } from '@shell/core/types';
import extensionRouting from './routing/extension-routing';

export default function (plugin: IPlugin) {
  importTypes(plugin);
  plugin.metadata = require('./package.json');
  plugin.addProduct(require('./product'));
  plugin.addRoutes(extensionRouting);
}
*/

import { importTypes } from '@rancher/auto-import';
import { IPlugin } from '@shell/core/types';
import NewFeature from './NewFeature.vue';
import extensionRouting from './routing/extension-routing';

// Init the package
export default function(plugin: IPlugin): void {
  // Auto-import model, detail, edit from the folders
  importTypes(plugin);

  // Provide plugin metadata from package.json
  plugin.metadata = require('./package.json');

  // Load a product
  plugin.addProduct(require('./product'));

   plugin.addRoutes(extensionRouting);
/*
  plugin.addRoute({
    name:      'clock',
    path:      '/clock',
    component: NewFeature
  });
  */
 /*
   plugin.addRoute({
    name:      'rancher-ui-test',
    path:      '/rancher-ui-test',
    component: () => import('./pages/index.vue'),
  });
  */
}