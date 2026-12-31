import { describe, expect, it } from 'vitest';
import { getLocalePaths } from './paths';

describe('getLocalePaths', () => {
  it.each([
    ['/', '/', '/es/'],
    ['/es/', '/', '/es/'],
    ['/projects/naticake/', '/projects/naticake/', '/es/projects/naticake/'],
    ['/es/projects/naticake/', '/projects/naticake/', '/es/projects/naticake/'],
    ['/essays/', '/essays/', '/es/essays/'],
    ['/projects/estimates/', '/projects/estimates/', '/es/projects/estimates/'],
  ])('finds both versions of %s', (pathname, en, es) => {
    expect(getLocalePaths(pathname)).toEqual({ en, es });
  });
});
