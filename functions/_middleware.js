// Send visitors on the bare Cloudflare address (tomshubert-com.pages.dev) and on www to the real domain.
// Branch previews (e.g. hero-mockup.tomshubert-com.pages.dev) are left alone.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'tomshubert-com.pages.dev' || url.hostname === 'www.tomshubert.com') {
    url.hostname = 'tomshubert.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
