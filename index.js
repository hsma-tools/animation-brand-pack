// The brand pack: your organisation's brands, kept in their own private repository and added to an animation
// project as a git submodule at brands/. The template finds this file by itself (tools/brand-pack.mjs) and adds
// these brands to its built-in demo brands.
//
// Each brand is a folder here, shaped like src/brands/demo/ in the template (a complete, commented example), and
// imported below. Brand code imports from the template only through ../../src/brand-api.js. In a project, type
// /make-brand to have Claude make one.
//
// No package.json here, on purpose: the template's own ("type": "module", its node_modules) must apply.

// import example from './example/index.js';

export const brands = {
  // example,
};

/** The brand API version (BRAND_API_VERSION in the template's src/brand-api.js) these brands were written for. */
export const requiresBrandApi = 1;
