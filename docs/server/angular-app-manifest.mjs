
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/todo-redux-app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/todo-redux-app"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 897, hash: 'f3b0099e26b9069e9a2b880b7cbfc021a1b349333ad6506678bef0fcbbc5fb6e', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1019, hash: '1170ff0da2fb335e491f5d093474b8690ca36ed6502bc81827b9c4ba193fcccd', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 9394, hash: '1c09f3652d901b9b5c8bdaefb95a5274d919731e6409ad1042ed34633d004a7e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-PROXTS4M.css': {size: 5615, hash: 'i4/24Q4oo7g', text: () => import('./assets-chunks/styles-PROXTS4M_css.mjs').then(m => m.default)}
  },
};
