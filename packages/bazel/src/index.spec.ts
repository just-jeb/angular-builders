import type { BuilderContext } from '@angular-devkit/architect';

jest.mock('@angular-devkit/architect', () => ({ createBuilder: (fn: unknown) => fn }), {
  virtual: true,
});
jest.mock('@bazel/bazelisk/bazelisk', () => ({ getNativeBinary: () => '/nonexistent/bazelisk' }), {
  virtual: true,
});
jest.mock('@bazel/ibazel', () => ({ getNativeBinary: () => '/nonexistent/ibazel' }), {
  virtual: true,
});

import builder from './index';

const run = builder as unknown as (
  options: object,
  context: Pick<BuilderContext, 'logger'>
) => Promise<{ success: boolean }>;

describe('bazel builder', () => {
  afterEach(() => {
    process.removeAllListeners('SIGINT');
    process.removeAllListeners('SIGTERM');
  });

  it('reports failure instead of crashing when the bazel binary cannot be spawned', async () => {
    const logger = { error: jest.fn() };

    const result = await run(
      { bazelCommand: 'build', targetLabel: '//:app', watch: false },
      { logger } as unknown as Pick<BuilderContext, 'logger'>
    );

    expect(result).toEqual({ success: false });
    expect(logger.error).toHaveBeenCalledWith(expect.stringContaining('ENOENT'));
  });
});
