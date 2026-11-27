# Deployment Infrastructure

Terraform and AWS deployment configuration will be added after application structure is established.

Initial target:

- Region: `af-south-1`
- Web container: Next.js standalone image
- CMS: private Strapi container
- PostgreSQL: private managed database
- Search: private Meilisearch service
- Public ingress: HTTPS load balancer or CDN
