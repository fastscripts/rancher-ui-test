import { IPlugin } from '@shell/core/types';

export function init($plugin: IPlugin, store: any) {
  const PRODUCT_NAME = 'rancher-ui-test';  // Oder dein gewünschter Name

  const { product } = $plugin.DSL(store, PRODUCT_NAME);

  product({
    icon:        'globe',
   // inStore:     'cluster',
   inStore: 'management',
    weight:      100,
    //to: { name: 'rancher-ui-test', params: { cluster: 'local' } }
    to: {
      name:   `${PRODUCT_NAME}-c-cluster`,
      params: { product: PRODUCT_NAME, cluster: '_' }
    } 
  });
} 


  /*

import { IPlugin } from '@shell/core/types';

import { Product } from './types/product';

export const NAME = 'clock';

export function init($plugin: IPlugin, store: any) {
  const {
    product,
  } = $plugin.DSL(store, Product.name);

  // registering a cluster-level product
  product({
    inStore: 'management',
    icon: 'globe',
    label: 'Clock',
    removable: false,
    showClusterSwitcher: false,
    category: 'global',
    to: { name: 'clock', params: { cluster: 'local' } }
  } as any);
}

*/