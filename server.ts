import { createRequestHandler, RouterContextProvider } from 'react-router';
import * as serverBuild from 'virtual:react-router/server-build';

/** Runtime-agnostic Web fetch entry: Oxygen, Cloudflare Workers or a Node
 * adapter can all call this handler. No deployment-specific imports. */
export default {
  async fetch(request: Request, env: Env, executionContext: ExecutionContext): Promise<Response> {
    const routerContext = new RouterContextProvider();
    routerContext.cache = await caches.open('veltr-storefront-v1');
    routerContext.env = env;
    routerContext.waitUntil = executionContext.waitUntil.bind(executionContext);

    const handleRequest = createRequestHandler(serverBuild, import.meta.env.MODE);
    return handleRequest(request, routerContext as never);
  },
};
