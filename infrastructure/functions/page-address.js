// S3 stores each page as a folder with an index.html file, but the site uses
// clean addresses such as /projects/naticake/.
function handler(event) {
  const request = event.request;
  const isFile = request.uri.split('/').pop().includes('.');

  if (request.uri.endsWith('/')) {
    request.uri += 'index.html';
  } else if (!isFile) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: `${request.uri}/` } },
    };
  }

  return request;
}
