// Cloudflare Pages Function: /.well-known/search
// Delegates to the shared /api/search handler for agent & OpenSearch discovery
export { onRequestGet } from '../api/search';
