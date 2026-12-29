/**
 * Topic: API Protocol & Service Topology Decision Recommender
 * Run: node 01-backend-runtime-and-api-protocol.ts
 */
interface ApiNeed {
  fullStackTsMonorepo: boolean;
  internalServiceToService: boolean;
  needsBidirectionalRealtime: boolean;
  publicThirdPartyConsumers: boolean;
}

function chooseApiProtocol(need: ApiNeed): string {
  if (need.needsBidirectionalRealtime) return "WebSockets (with REST fallback for initial fetch)";
  if (need.internalServiceToService) return "gRPC (Protobuf contracts + HTTP/2 streaming)";
  if (need.fullStackTsMonorepo && !need.publicThirdPartyConsumers) {
    return "tRPC (end-to-end TypeScript inference without codegen)";
  }
  return "REST + OpenAPI + JSON (universal caching, CDN & third-party friendly)";
}

console.log("Internal microservices:", chooseApiProtocol({ fullStackTsMonorepo: false, internalServiceToService: true, needsBidirectionalRealtime: false, publicThirdPartyConsumers: false }));
console.log("Public SaaS API:", chooseApiProtocol({ fullStackTsMonorepo: true, internalServiceToService: false, needsBidirectionalRealtime: false, publicThirdPartyConsumers: true }));
console.log("TS Monorepo internal:", chooseApiProtocol({ fullStackTsMonorepo: true, internalServiceToService: false, needsBidirectionalRealtime: false, publicThirdPartyConsumers: false }));
