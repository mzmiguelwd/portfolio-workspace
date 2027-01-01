const SITE = 'mzmiguel.com';

function redirectTo(address) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: { location: { value: address } },
  };
}

// S3 stores each page as a folder with an index.html file, but the site uses
// clean addresses such as /projects/naticake/.
function handler(event) {
  const request = event.request;
  const isFile = request.uri.split('/').pop().includes('.');
  const path =
    isFile || request.uri.endsWith('/') ? request.uri : `${request.uri}/`;

  // One address for each page, so visitors and search engines never see two.
  if (request.headers.host.value === `www.${SITE}`) {
    return redirectTo(`https://${SITE}${path}`);
  }

  if (path !== request.uri) return redirectTo(path);

  if (path.endsWith('/')) request.uri += 'index.html';

  return request;
}
