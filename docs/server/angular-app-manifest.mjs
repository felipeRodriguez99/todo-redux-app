
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 882, hash: '5d4dd3b762ca86e9a77c4b3ac1f39b9b7331e6aa36546e9bb3a38668cf0a5de1', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1004, hash: '8a4abdca9330f46db5bd6184a746e3ce67f305f6d24883df6d411ee9deaddfe8', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 9379, hash: '19a5958017159011f17fba492cd31fcacf6ae077707f11c51eadf861ca7b35fd', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-PROXTS4M.css': {size: 5615, hash: 'i4/24Q4oo7g', text: () => import('./assets-chunks/styles-PROXTS4M_css.mjs').then(m => m.default)}
  },
};
