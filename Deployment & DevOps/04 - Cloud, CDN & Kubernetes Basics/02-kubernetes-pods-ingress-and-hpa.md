---
topic: Kubernetes Pods, Probes, Resource Limits & HPA
category: Deployment & DevOps / 04 - Cloud, CDN & Kubernetes Basics
type: devops+config
priority: high
related_code: ./k8s-deployment.yaml
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Kubernetes Pods, Probes, Resource Limits & HPA

## Core Kubernetes Building Blocks
- **Pod**: Smallest deployable unit (1+ co-located containers sharing localhost & network).
- **Deployment**: Manages ReplicaSets + rolling updates (`maxUnavailable: 0`).
- **Service (`ClusterIP` / `LoadBalancer`)** + **Ingress**: Stable virtual DNS/IP + L7 HTTP path/TLS routing to dynamic Pod IPs.
- **Requests vs Limits**: `requests` reserves CPU/RAM for scheduling; exceeding memory `limits` triggers **`OOMKilled` (`Exit 137`)**!
- **HPA (HorizontalPodAutoscaler)**: Automatically scales Pod replicas (`min: 2, max: 10`) based on CPU/memory/custom RPS metrics.
