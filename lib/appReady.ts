// Client-side session flag: `false` during the app's very first render, set
// `true` after the first route mounts (see RouteTransition). Lets the home
// Loader play only on a genuine first page load, while client-side navigations
// to home are handled by the route-transition curtain instead of the loader.
export const session = { hasMounted: false };
