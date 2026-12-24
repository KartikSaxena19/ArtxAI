//we use this only to check that which user created which chat so that we can show in their frontend 
// either we can do it by extracting it from redis by session id or by using this 

import proxy from "express-http-proxy";

export const proxyWithHeader = (serviceUrl) => {
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      if (srcReq.user) {
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;
        // the user id is now known as x-user-id
      }
      return proxyReqOpts
    },
  });
};
