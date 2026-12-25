# Custom ESBuild [builders](#builders) for Angular build facade

[![npm version](https://img.shields.io/npm/v/@angular-builders/custom-esbuild.svg) ![npm (tag)](https://img.shields.io/npm/v/@angular-builders/custom-esbuild/next.svg) ![npm](https://img.shields.io/npm/dm/@angular-builders/custom-esbuild.svg)](https://www.npmjs.com/package/@angular-builders/custom-esbuild)

Allow customizing ESBuild configuration

# Table of Contents

- [Usage](#usage)
  - [Manual setup](#manual-setup)
  - [For Example](#for-example)
- [Builders](#builders)
  - [Custom ESBuild `application`](#custom-esbuild-application)
    - [Example](#example)
  - [Custom ESBuild `dev-server`](#custom-esbuild-dev-server)
    - [Example](#example)
  - [Custom ESBuild `unit-test`](#custom-esbuild-unit-test)
    - [Example](#example-1)
- [Index Transform](#index-transform)
  - [Example](#example-2)
- [Updating](#updating)
- [ES Modules (ESM) Support](#es-modules-esm-support)

# This documentation is for the latest major version only

> ⚠️ **Version alignment:** The major version of `@angular-builders/custom-esbuild` must match the major version of `@angular/core` in your project. For example, Angular 19 requires `@angular-builders/custom-esbuild`@19.x, Angular 20 requires `@angular-builders/custom-esbuild`@20.x, etc. Using a mismatched version is the most common source of issues.

## Previous versions

<details>
  <summary>Click to expand</summary>

- [Version 21](https://github.com/just-jeb/angular-builders/blob/21.x.x/packages/custom-esbuild/README.md)
- [Version 20](https://github.com/just-jeb/angular-builders/blob/20.x.x/packages/custom-esbuild/README.md)
- [Version 19](https://github.com/just-jeb/angular-builders/blob/19.x.x/packages/custom-esbuild/README.md)
- [Version 18](https://github.com/just-jeb/angular-builders/blob/18.x.x/packages/custom-esbuild/README.md)
- [Version 17](https://github.com/just-jeb/angular-builders/blob/17.x.x/packages/custom-esbuild/README.md)

</details>

## Prerequisites:

- [Angular CLI 22](https://www.npmjs.com/package/@angular/cli)

# Usage

```bash
ng add @angular-builders/custom-esbuild
```

This is the fastest path. It adds `@angular-builders/custom-esbuild` as a dev dependency and installs it, then updates `angular.json` for you. When a project's `build` target is already on esbuild (`@angular/build:application`), the schematic rewrites `build` to `@angular-builders/custom-esbuild:application` and `serve` to `@angular-builders/custom-esbuild:dev-server`, merging your existing options into the new target definitions. A `test` target already running Vitest gets rewired to `@angular-builders/custom-esbuild:unit-test` in the same pass, and running the schematic again is safe.

When the `build` target is still on webpack, the schematic leaves it alone by default and logs what to do: run Angular's `use-application-builder` migration first, re-run `ng add @angular-builders/custom-esbuild`, then port anything in `webpack.config.js` into esbuild plugins by hand — see the `plugins` option [below](#custom-esbuild-application).

Options:

| Option             | What it does                                                                                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--project <name>` | The project to configure; omit it in a single-project workspace. In a multi-project workspace it falls back to `defaultProject`, or configures every project if none is set.     |
| `--unit-test`      | Creates a `test` target on `@angular-builders/custom-esbuild:unit-test`, or moves a Karma or Jest one onto it; without the flag, an existing Karma or Jest target is left alone. |
| `--from-webpack`   | Runs the mechanical `build`/`serve` rewrite on a webpack project ahead of Angular's `use-application-builder` migration, leaving the plugin port manual.                         |

## Manual setup

`ng add` performs the steps below on your behalf. Reach for this section if you're wiring the builder in without the schematic, or want to see exactly what changes in `angular.json`.

1.  `npm i -D @angular-builders/custom-esbuild`
2.  In your `angular.json`:
    ```js
    "projects": {
      ...
      "[project]": {
        ...
        "architect": {
          ...
          "[architect-target]": {
            "builder": "@angular-builders/custom-esbuild:[application|dev-server|unit-test]",
            "options": {
              ...
            }
    ```
    Where:
    - [project] is the name of the project to which you want to add the builder
    - [architect-target] is the name of build target you want to run (build, serve, test etc. or any custom target)
    - [application|dev-server|unit-test] one of the supported builders - [application](#Custom-esbuild-application), [dev-server](#Custom-esbuild-dev-server), or [unit-test](#Custom-esbuild-unit-test)
3.  If `[architect-target]` is not one of the predefined targets (like build, serve, test etc.) then run it like this:  
    `ng run [project]:[architect-target]`  
    If it is one of the predefined targets, you can run it with `ng [architect-target]`

## For Example

- angular.json:
  ```js
  "projects": {
    ...
    "example-app": {
      ...
      "architect": {
        ...
        "build": {
          "builder": "@angular-builders/custom-esbuild:browser",
          "options": {
            ...
          }
  ```
- Run the build: `ng build`

# Builders

- [@angular-builders/custom-esbuild:application](#Custom-esbuild-application)
- [@angular-builders/custom-esbuild:dev-server](#Custom-esbuild-dev-server)
- [@angular-builders/custom-esbuild:unit-test](#Custom-esbuild-unit-test)

## Custom ESBuild `application`

The `@angular-builders/custom-esbuild:application` builder is an extension of the `@angular-devkit/build-angular:application` builder, allowing the specification of additional properties on top of the existing ones. The custom builder runs the original builder at the end, incorporating extra parameters specified in the extended configuration. It will also perform `index.html` transformations if specified.

Builder options:

- All the `@angular-devkit/build-angular:application` options
- `plugins`
- `indexHtmlTransformer`: [see below](#index-transform)

### Example

`angular.json`:

```js
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-esbuild:application",
    "options": {
      "plugins": ["./esbuild/plugins.ts", { "path": "./esbuild/define-env.ts", "options": { "stage": "development" } }],
      "indexHtmlTransformer": "./esbuild/index-html-transformer.js",
      "outputPath": "dist/my-cool-client",
      "index": "src/index.html",
      "browser": "src/main.ts",
      "polyfills": ["zone.js"],
      "tsConfig": "src/tsconfig.app.json"
    },
    "configurations": {
      "production": {
        "plugins": ["./esbuild/plugins.ts", { "path": "./esbuild/define-env.ts", "options": { "stage": "production" } }]
      }
    }
  }
```

In the above example, we specify the list of `plugins` that should implement the ESBuild plugin schema. These plugins are custom user plugins and are added to the original ESBuild Angular configuration. Additionally, the `indexHtmlTransformer` property is used to specify the path to the file that exports the function used to modify the `index.html`.

The plugin file can export either a single plugin, a list of plugins or a factory function that returns a plugin or list of plugins. If a plugin accepts configuration then the config should be provided in `angular.json`:

```ts
// esbuild/plugins.ts
import type { Plugin, PluginBuild } from 'esbuild';

const defineTextPlugin: Plugin = {
  name: 'define-text',
  setup(build: PluginBuild) {
    const options = build.initialOptions;
    options.define.buildText = JSON.stringify('This text is provided during the compilation');
  },
};

export default defineTextPlugin;
```

OR:

```ts
// esbuild/plugins.ts
import type { Plugin, PluginBuild } from 'esbuild';

function defineEnv(pluginOptions: { stage: string }): Plugin {
  return {
    name: 'define-env',
    setup(build: PluginBuild) {
      const buildOptions = build.initialOptions;
      buildOptions.define.stage = JSON.stringify(pluginOptions.stage);
    },
  };
}

export default defineEnv;
```

Or:

```ts
// esbuild/plugins.ts
import type { Plugin, PluginBuild } from 'esbuild';

const defineTextPlugin: Plugin = {
  name: 'define-text',
  setup(build: PluginBuild) {
    const options = build.initialOptions;
    options.define.buildText = JSON.stringify('This text is provided during the compilation');
  },
};

const updateExternalPlugin: Plugin = {
  name: 'update-external',
  setup(build: PluginBuild) {
    const options = build.initialOptions;
    options.external ??= [];
    options.external.push('elysia');
  },
};

export default [defineTextPlugin, updateExternalPlugin];
```

Or:

```ts
// esbuild/plugins.ts
import type { Plugin, PluginBuild } from 'esbuild';
import type { ApplicationBuilderOptions } from '@angular-devkit/build-angular';
import type { Target } from '@angular-devkit/architect';

export default (builderOptions: ApplicationBuilderOptions, target: Target): Plugin => {
  return {
    name: 'define-text',
    setup(build: PluginBuild) {
      const options = build.initialOptions;
      // target.project is the Angular project name (e.g. "my-app")
      options.define.currentProject = JSON.stringify(target.project);
      // target.configuration is the active build configuration (e.g. "production", "staging")
      options.define.currentConfiguration = JSON.stringify(target.configuration ?? 'default');
    },
  };
};
```

## Custom ESBuild `dev-server`

The `@angular-builders/custom-esbuild:dev-server` is an enhanced version of the `@angular-devkit/build-angular:dev-server` builder that allows the specification of `middlewares` (Vite's `Connect` functions). It also obtains `plugins` and `indexHtmlTransformer` from the `:application` configuration to run the Vite server with all the necessary configuration applied.

### Example

`angular.json`:

```js
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-esbuild:application",
    "options": {
      "plugins": ["./esbuild/plugin-1.js"]
      ...
    }
  },
  "serve": {
    "builder": "@angular-builders/custom-esbuild:dev-server",
    "options": {
      "middlewares": ["./esbuild/my-middleware.js"],
      "buildTarget": "my-project:build"
    }
  }
```

## Custom ESBuild `unit-test`

The `@angular-builders/custom-esbuild:unit-test` builder is an enhanced version of the `@angular/build:unit-test` builder that reuses your application ESBuild plugins during test execution. It reads the `plugins` from the referenced `:application` build target and runs the official unit test builder with those plugins applied.
There is no need to specify a `runner` option as the only supported test runner is Vitest. A project still on Karma keeps its `test` target untouched when you run `ng add @angular-builders/custom-esbuild`; pass `--unit-test` to move it onto this builder.

### Example-1

`angular.json`:

```js
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-esbuild:application",
    "options": {
      "plugins": ["./esbuild/plugin-1.js"]
      ...
    }
  },
  "test": {
    "builder": "@angular-builders/custom-esbuild:unit-test",
    "options": {
      "buildTarget": "my-project:build",
      "tsConfig": "src/tsconfig.spec.json"
    }
  }
}
```

# Index Transform

Since Angular 8, `index.html` is not generated as part of the build. If you want to modify your `index.html`, you should use the `indexHtmlTransformer` option. `indexHtmlTransformer` is a path (relative to the workspace root) to a `.js` or `.ts` file that exports a transformation function for `index.html`. If `indexHtmlTransformer` is written in TypeScript, the application's `tsConfig` file will be used by `tsnode` for its execution:

```typescript
type IndexHtmlTransform = (
  indexHtmlContent: string,
  target: Target,
  options: CustomEsbuildApplicationSchema
) => string | Promise<string>;
```

The function receives the original `index.html` content generated by Angular CLI, the target, and the builder options, and returns the new content as a `string` or a `Promise<string>`. The third argument is optional to use, so a transformer that only reads the first two keeps working.

`options` holds the resolved options of the `application` target, with the active configuration already applied: `outputPath`, `baseHref`, `optimization`, `plugins` and the rest of what the builder received from `angular.json`. Under `dev-server`, it is the options of the build target the dev server runs.

It is useful when you want to transform your `index.html` according to the build options.

## Example

`angular.json`:

```js
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-esbuild:application",
    "options": {
      "indexHtmlTransformer": "./esbuild/index-html-transformer.js"
      ...
    }
```

`index-html-transformer.js`:

```js
module.exports = (indexHtml, target, options) => {
  // target.configuration is the active build configuration (e.g. "production", "staging")
  // target.project is the Angular project name
  // options holds the resolved builder options (e.g. options.baseHref)
  const i = indexHtml.indexOf('</body>');
  const content = `<p>Base href: ${options.baseHref}</p>`;
  return `${indexHtml.slice(0, i)}
            ${content}
            ${indexHtml.slice(i)}`;
};
```

Alternatively, using TypeScript:

```ts
import type { Target } from '@angular-devkit/architect';
import type { CustomEsbuildApplicationSchema } from '@angular-builders/custom-esbuild';

export default (indexHtml: string, target: Target, options: CustomEsbuildApplicationSchema) => {
  // target.configuration is the active build configuration (e.g. "production", "staging")
  // target.project is the Angular project name
  const i = indexHtml.indexOf('</body>');
  const content = `<p>Base href: ${options.baseHref}</p>`;
  return `${indexHtml.slice(0, i)}
            ${content}
            ${indexHtml.slice(i)}`;
};
```

In the example we add a paragraph with an example content to your `index.html`. It is a very simple example without any asynchronous code but you can also return a `Promise` from this function.

# Updating

```bash
ng update @angular-builders/custom-esbuild
```

Version 22 replaced `ts-node` with [jiti](https://github.com/unjs/jiti) for loading `.ts` plugins and `indexHtmlTransformer` files. The migration cleans up the old setup: it strips the `ts-node/esm` loader workaround out of your npm scripts, removes the `ts-node` and `tsconfig-paths` devDependencies, and lifts path-mapping options out of a `ts-node` tsconfig section into `compilerOptions`. See the [migration guide](https://github.com/just-jeb/angular-builders/blob/master/MIGRATION.MD) for the full detail.

One thing it can't automate: jiti transpiles `.ts` plugins and transformers at build time without type-checking them. See [Type-checking TypeScript plugins and transformers](#type-checking-typescript-plugins-and-transformers) for the CI-side workaround.

Every migration between your installed version and the target runs in one pass, and updating from version 17 or later is supported. `@angular-builders/custom-esbuild@22` peer-depends on Angular 22, though, so the project needs to be on Angular 22 already before this command's migrations apply. Upgrading Angular itself is a separate step you run first.

# ES Modules (ESM) Support

Custom ESBuild builder fully supports ESM.

- If your app has `"type": "module"` both `plugin.js` and `index-html-transformer.js` will be treated as ES modules, unless you change their file extension to `.cjs`. In that case they'll be treated as CommonJS Modules. [Example](../../examples/custom-esbuild/sanity-esbuild-app-esm).
- For `"type": "commonjs"` (or unspecified type) both `plugin.js` and `index-html-transformer.js` will be treated as CommonJS modules unless you change their file extension to `.mjs`. In that case they'll be treated as ES Modules. [Example](../../examples/custom-esbuild/sanity-esbuild-app).
- **TypeScript plugins and transformers work in both CommonJS and ESM projects with no extra setup** — just point the builder at your `.ts` file. Versions before 22 needed a `ts-node/esm` loader forced through `NODE_OPTIONS`; v22 moved to jiti and dropped that requirement. Running [`ng update @angular-builders/custom-esbuild`](#updating) strips the old `NODE_OPTIONS` setup from your scripts for you. TypeScript path aliases are supported in both module formats.

### Type-checking TypeScript plugins and transformers

`.ts` plugins and `indexHtmlTransformer` files are loaded with [jiti](https://github.com/unjs/jiti) and **transpiled, not type-checked**, at build time — the switch from `ts-node` in v22, covered by the [migration above](#updating). `ng update` handles the script, dependency, and tsconfig cleanup that switch requires; the type-checking gap it leaves behind is what this section is for. Your editor still type-checks them as you write. To enforce type-checking in CI, add a dedicated tsconfig that includes them and run `tsc`:

`tsconfig.build-config.json`:

```jsonc
{
  "extends": "./tsconfig.json",
  "compilerOptions": { "noEmit": true },
  "include": ["plugins/**/*.ts", "index-html-transformer.ts"],
}
```

```bash
tsc --noEmit -p tsconfig.build-config.json
```
