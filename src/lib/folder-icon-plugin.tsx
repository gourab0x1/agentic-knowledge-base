import { createElement } from 'react';
import type { LoaderPlugin } from 'fumadocs-core/source';

/**
 * Renders /public/folder.png as the icon for any page-tree node that
 * doesn't already have one resolved (run this after lucideIconsPlugin()
 * in the plugins array, so a collection root's own named icon wins and
 * this only fills in everything beneath it). Applies to every current
 * and future node in the source it's attached to - no per-page icon
 * field needs to be set for new categories or pages to pick this up.
 */
export function folderIconPlugin(): LoaderPlugin {
  function replaceIcon<T extends { icon?: unknown }>(node: T): T {
    if (node.icon === undefined || typeof node.icon === 'string') {
      node.icon = createElement('img', {
        key: 'folder-icon',
        src: '/resources/folder.png',
        alt: '',
        width: 16,
        height: 16,
        className: 'size-4 shrink-0',
      }) as T['icon'];
    }
    return node;
  }

  return {
    name: 'kynetiq:folder-icon',
    transformPageTree: {
      file: replaceIcon,
      folder: replaceIcon,
      separator: replaceIcon,
    },
  };
}
