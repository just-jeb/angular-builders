# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [22.1.0](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.1.0-beta.0...%40angular-builders%2Fcustom-webpack%4022.1.0) (2027-01-02)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.1.0-beta.0](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.0.2-beta.3...%40angular-builders%2Fcustom-webpack%4022.1.0-beta.0) (2026-12-25)

### Features

* pass builder options to index HTML transforms ([#2474](https://github.com/just-jeb/angular-builders/issues/2474)) ([3372755](https://github.com/just-jeb/angular-builders/commit/3372755680e2f27b3c4d03e2746ae58d127346a3)), closes [#2419](https://github.com/just-jeb/angular-builders/issues/2419)

## [22.0.2-beta.3](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.0.2-beta.2...%40angular-builders%2Fcustom-webpack%4022.0.2-beta.3) (2026-10-20)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.2-beta.2](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.0.2-beta.1...%40angular-builders%2Fcustom-webpack%4022.0.2-beta.2) (2026-10-03)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.2-beta.1](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.0.2-beta.0...%40angular-builders%2Fcustom-webpack%4022.0.2-beta.1) (2026-08-30)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.2-beta.0](https://github.com/just-jeb/angular-builders/compare/%40angular-builders%2Fcustom-webpack%4022.0.1...%40angular-builders%2Fcustom-webpack%4022.0.2-beta.0) (2026-08-19)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@22.0.1-beta.0...@angular-builders/custom-webpack@22.0.1) (2026-06-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@22.0.0...@angular-builders/custom-webpack@22.0.1-beta.0) (2026-06-22)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@22.0.0-beta.1...@angular-builders/custom-webpack@22.0.0) (2026-06-10)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@22.0.0-beta.0...@angular-builders/custom-webpack@22.0.0-beta.1) (2026-06-09)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [22.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0...@angular-builders/custom-webpack@22.0.0-beta.0) (2026-06-09)

### ⚠ BREAKING CHANGES

- All packages now require Angular 22.
- User TypeScript config/plugin modules now load via `jiti` instead of `ts-node`. Configs are transpiled rather than type-checked (run `tsc --noEmit` separately if you relied on build-time type-checking); `ts-node` and `tsconfig-paths` are no longer dependencies; and the `NODE_OPTIONS='--loader ts-node/esm'` workaround for ESM apps is no longer needed.

### Features

- ng add / ng update schematics for jest, custom-esbuild, custom-webpack ([#2267](https://github.com/just-jeb/angular-builders/issues/2267)) ([062f423](https://github.com/just-jeb/angular-builders/commit/062f423cbe2f87d97017ef4801cf6afb209f9191)), closes [#22](https://github.com/just-jeb/angular-builders/issues/22)
- replace ts-node with jiti for loading TypeScript modules ([#2287](https://github.com/just-jeb/angular-builders/issues/2287)) ([0348e06](https://github.com/just-jeb/angular-builders/commit/0348e06df73f57e62a8803a20c8b7b66b664a5d0)), closes [#816](https://github.com/just-jeb/angular-builders/issues/816)
- upgrade builders + examples to Angular 22 (22.0.0-rc.2) ([#2264](https://github.com/just-jeb/angular-builders/issues/2264)) ([9ed7020](https://github.com/just-jeb/angular-builders/commit/9ed7020edc14b706fb3bbcbf811ac8ad3ea7e132))

### Miscellaneous Chores

- graduate Angular 22 from RC to GA ([daec882](https://github.com/just-jeb/angular-builders/commit/daec8828f1dcd34c989af6ae782a431b3f3205ee))

## [21.1.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.13...@angular-builders/custom-webpack@21.1.0) (2026-06-08)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.13](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.12...@angular-builders/custom-webpack@21.1.0-beta.13) (2026-06-05)

### Reverts

- remove redundant TS2742 builder annotations ([#2275](https://github.com/just-jeb/angular-builders/issues/2275), [#2278](https://github.com/just-jeb/angular-builders/issues/2278)) ([#2279](https://github.com/just-jeb/angular-builders/issues/2279)) ([a2882e5](https://github.com/just-jeb/angular-builders/commit/a2882e511ae2fa44dc445dbc9e73882de70981b5))

## [21.1.0-beta.12](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.11...@angular-builders/custom-webpack@21.1.0-beta.12) (2026-06-04)

### Bug Fixes

- **builders:** annotate builder default exports with Builder<T> to avoid TS2742 ([#2278](https://github.com/just-jeb/angular-builders/issues/2278)) ([7db3848](https://github.com/just-jeb/angular-builders/commit/7db3848c7c3bf8362904130cbab8c7711cdac4ed))

## [21.1.0-beta.11](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.10...@angular-builders/custom-webpack@21.1.0-beta.11) (2026-06-01)

### Bug Fixes

- **common:** add resolveJsonModule to ts-node compilerOptions (fixes [#816](https://github.com/just-jeb/angular-builders/issues/816)) ([#2189](https://github.com/just-jeb/angular-builders/issues/2189)) ([6b16727](https://github.com/just-jeb/angular-builders/commit/6b16727b2c4c2298418484fe346b5db931764fbb))

## [21.1.0-beta.10](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.9...@angular-builders/custom-webpack@21.1.0-beta.10) (2026-05-09)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.9](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.8...@angular-builders/custom-webpack@21.1.0-beta.9) (2026-05-08)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.8](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.7...@angular-builders/custom-webpack@21.1.0-beta.8) (2026-05-07)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.7](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.6...@angular-builders/custom-webpack@21.1.0-beta.7) (2026-04-26)

### Bug Fixes

- **common:** remove moduleResolution override in ts-node register (fixes [#2025](https://github.com/just-jeb/angular-builders/issues/2025)) ([#2187](https://github.com/just-jeb/angular-builders/issues/2187)) ([a0daa6a](https://github.com/just-jeb/angular-builders/commit/a0daa6a9730c4f918667f5f9a99dc373a41c1382))
- **custom-webpack:** preserve anonymous plain-object plugins during merge ([#2183](https://github.com/just-jeb/angular-builders/issues/2183)) ([c0336c2](https://github.com/just-jeb/angular-builders/commit/c0336c2d01fa90d632bc431fd3f45593fdaad17b)), closes [angular/angular-cli#16817](https://github.com/angular/angular-cli/issues/16817) [#1908](https://github.com/just-jeb/angular-builders/issues/1908) [#1908](https://github.com/just-jeb/angular-builders/issues/1908)
- **deps:** add rxjs>=7 as peer dependency to custom-esbuild, custom-webpack, and jest (fixes [#1863](https://github.com/just-jeb/angular-builders/issues/1863)) ([#2188](https://github.com/just-jeb/angular-builders/issues/2188)) ([2e067f5](https://github.com/just-jeb/angular-builders/commit/2e067f51eb3efb65fbef7050b8a10c499a585f0a))

## [21.1.0-beta.6](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.5...@angular-builders/custom-webpack@21.1.0-beta.6) (2026-03-10)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.5](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.4...@angular-builders/custom-webpack@21.1.0-beta.5) (2026-02-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.4](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.3...@angular-builders/custom-webpack@21.1.0-beta.4) (2026-02-22)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.3](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.2...@angular-builders/custom-webpack@21.1.0-beta.3) (2026-02-18)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.1...@angular-builders/custom-webpack@21.1.0-beta.2) (2026-02-16)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.1.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.1.0-beta.0...@angular-builders/custom-webpack@21.1.0-beta.1) (2026-02-15)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 21.1.0-beta.0 (2026-01-18)

- feat(ci): add Turborepo for affected detection (#1981) ([884098b](https://github.com/just-jeb/angular-builders/commit/884098b)), closes [#1981](https://github.com/just-jeb/angular-builders/issues/1981)

## <small>21.0.4-beta.0 (2026-01-16)</small>

- ci: revamp CI/CD with parallel matrix jobs (#1980) ([8de5b74](https://github.com/just-jeb/angular-builders/commit/8de5b74)), closes [#1980](https://github.com/just-jeb/angular-builders/issues/1980)

## <small>21.0.3 (2026-01-14)</small>

**Note:** Version bump only for package @angular-builders/custom-webpack

## <small>21.0.3-beta.1 (2026-01-14)</small>

**Note:** Version bump only for package @angular-builders/custom-webpack

## <small>21.0.3-beta.0 (2026-01-14)</small>

- ci(release): publish ([9c0d187](https://github.com/just-jeb/angular-builders/commit/9c0d187))
- ci(release): publish ([5d8e5f7](https://github.com/just-jeb/angular-builders/commit/5d8e5f7))

## [21.0.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.0.1-beta.0...@angular-builders/custom-webpack@21.0.2) (2026-01-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.0.1-beta.0...@angular-builders/custom-webpack@21.0.1) (2026-01-12)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.0.0-beta.1...@angular-builders/custom-webpack@21.0.1-beta.0) (2026-01-12)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@21.0.0-beta.1...@angular-builders/custom-webpack@21.0.0) (2026-01-12)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [21.0.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@20.0.1-beta.1...@angular-builders/custom-webpack@21.0.0-beta.1) (2025-12-17)

### ⚠ BREAKING CHANGES

- All packages now require Angular 21

### Miscellaneous Chores

- upgrade to Angular 21 ([98059dc](https://github.com/just-jeb/angular-builders/commit/98059dcfc2c2654f4672cb6f4597835522ee50ba)), closes [#1957](https://github.com/just-jeb/angular-builders/issues/1957)

## [21.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@20.0.1-beta.1...@angular-builders/custom-webpack@21.0.0-beta.0) (2025-12-17)

### ⚠ BREAKING CHANGES

- All packages now require Angular 21

### Miscellaneous Chores

- upgrade to Angular 21 ([98059dc](https://github.com/just-jeb/angular-builders/commit/98059dcfc2c2654f4672cb6f4597835522ee50ba)), closes [#1957](https://github.com/just-jeb/angular-builders/issues/1957)

## [20.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@20.0.1-beta.0...@angular-builders/custom-webpack@20.0.1-beta.1) (2025-11-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [20.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@20.0.0...@angular-builders/custom-webpack@20.0.1-beta.0) (2025-08-05)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [20.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@20.0.0-beta.0...@angular-builders/custom-webpack@20.0.0) (2025-06-25)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [20.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@19.0.1...@angular-builders/custom-webpack@20.0.0-beta.0) (2025-06-19)

### ⚠ BREAKING CHANGES

- **deps:** upgrade to Angular 20

### Features

- migrate to @angular/build ([db2fc68](https://github.com/just-jeb/angular-builders/commit/db2fc689cf58be44bcbee6a13e9729ec88138e1b))

### Miscellaneous Chores

- **deps:** upgrade to Angular 20 ([4f673a8](https://github.com/just-jeb/angular-builders/commit/4f673a8ae090c226b67c4e249a161a968e1964da))

## [19.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@19.0.1-beta.1...@angular-builders/custom-webpack@19.0.1) (2025-04-07)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [19.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@19.0.1-beta.0...@angular-builders/custom-webpack@19.0.1-beta.1) (2025-04-06)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [19.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@19.0.0...@angular-builders/custom-webpack@19.0.1-beta.0) (2025-04-03)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [19.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@19.0.0-beta.0...@angular-builders/custom-webpack@19.0.0) (2025-01-05)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [19.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@18.0.1-beta.0...@angular-builders/custom-webpack@19.0.0-beta.0) (2024-12-05)

### ⚠ BREAKING CHANGES

- **deps:** update to Angular 19 (#1871)

### Miscellaneous Chores

- **deps:** update to Angular 19 ([#1871](https://github.com/just-jeb/angular-builders/issues/1871)) ([d3b17ed](https://github.com/just-jeb/angular-builders/commit/d3b17ed1e520c299f0327b9b5c38a55494b0a19a))

## [18.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@18.0.0...@angular-builders/custom-webpack@18.0.1-beta.0) (2024-07-24)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [18.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@18.0.0-beta.3...@angular-builders/custom-webpack@18.0.0) (2024-06-17)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [18.0.0-beta.3](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.3-beta.1...@angular-builders/custom-webpack@18.0.0-beta.3) (2024-05-30)

### ⚠ BREAKING CHANGES

- update to Angular 18 (#1787)

### Miscellaneous Chores

- update to Angular 18 ([#1787](https://github.com/just-jeb/angular-builders/issues/1787)) ([eba47d5](https://github.com/just-jeb/angular-builders/commit/eba47d5749cdee361646895cc3d53e96868aa9d1))

## [18.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.3-beta.1...@angular-builders/custom-webpack@18.0.0-beta.0) (2024-05-30)

### ⚠ BREAKING CHANGES

- update to Angular 18 (#1787)

### Miscellaneous Chores

- update to Angular 18 ([#1787](https://github.com/just-jeb/angular-builders/issues/1787)) ([eba47d5](https://github.com/just-jeb/angular-builders/commit/eba47d5749cdee361646895cc3d53e96868aa9d1))

## [17.0.3-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.3-beta.0...@angular-builders/custom-webpack@17.0.3-beta.1) (2024-04-10)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.3-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.2...@angular-builders/custom-webpack@17.0.3-beta.0) (2024-04-04)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.2-beta.1...@angular-builders/custom-webpack@17.0.2) (2024-04-02)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.2-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.2-beta.0...@angular-builders/custom-webpack@17.0.2-beta.1) (2024-03-21)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.2-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.1...@angular-builders/custom-webpack@17.0.2-beta.0) (2024-03-14)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.1-beta.1...@angular-builders/custom-webpack@17.0.1) (2024-02-15)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.1-beta.0...@angular-builders/custom-webpack@17.0.1-beta.1) (2024-02-04)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.0...@angular-builders/custom-webpack@17.0.1-beta.0) (2024-01-18)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@17.0.0-beta.0...@angular-builders/custom-webpack@17.0.0) (2023-11-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [17.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.2-beta.2...@angular-builders/custom-webpack@17.0.0-beta.0) (2023-11-13)

### ⚠ BREAKING CHANGES

- **deps:** update to Angular 17 (#1518)

### Miscellaneous Chores

- **deps:** update to Angular 17 ([#1518](https://github.com/just-jeb/angular-builders/issues/1518)) ([236d0ac](https://github.com/just-jeb/angular-builders/commit/236d0acf7c46dc70787d8447fad79912a71e880b))

## [16.0.2-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.2-beta.1...@angular-builders/custom-webpack@16.0.2-beta.2) (2023-09-12)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.2-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.2-beta.0...@angular-builders/custom-webpack@16.0.2-beta.1) (2023-08-24)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.2-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.1...@angular-builders/custom-webpack@16.0.2-beta.0) (2023-08-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.1-beta.2...@angular-builders/custom-webpack@16.0.1) (2023-08-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.1-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.1-beta.1...@angular-builders/custom-webpack@16.0.1-beta.2) (2023-07-06)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.1-beta.0...@angular-builders/custom-webpack@16.0.1-beta.1) (2023-07-04)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.0...@angular-builders/custom-webpack@16.0.1-beta.0) (2023-06-21)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.0-beta.2...@angular-builders/custom-webpack@16.0.0) (2023-05-31)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.0-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.0-beta.1...@angular-builders/custom-webpack@16.0.0-beta.2) (2023-05-31)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@16.0.0-beta.0...@angular-builders/custom-webpack@16.0.0-beta.1) (2023-05-21)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [16.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@15.0.0...@angular-builders/custom-webpack@16.0.0-beta.0) (2023-05-17)

### ⚠ BREAKING CHANGES

- **deps:** update to Angular 16 (#1357)

### Miscellaneous Chores

- **deps:** update to Angular 16 ([#1357](https://github.com/just-jeb/angular-builders/issues/1357)) ([06392ae](https://github.com/just-jeb/angular-builders/commit/06392ae894896f2ba863991e486b57a7abc80c3c))

## [15.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@15.0.0-beta.0...@angular-builders/custom-webpack@15.0.0) (2022-12-20)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [15.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.1.0...@angular-builders/custom-webpack@15.0.0-beta.0) (2022-11-24)

### ⚠ BREAKING CHANGES

- **deps:** update to Angular 15, tsconfig-paths 4 (#1319)

### Miscellaneous Chores

- **deps:** update to Angular 15, tsconfig-paths 4 ([#1319](https://github.com/just-jeb/angular-builders/issues/1319)) ([dd47762](https://github.com/just-jeb/angular-builders/commit/dd47762b7da037f7b1bf3ebf6f8ebed4a9819ecb))

## [14.1.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.1.0-beta.0...@angular-builders/custom-webpack@14.1.0) (2022-11-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [14.1.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.2-beta.0...@angular-builders/custom-webpack@14.1.0-beta.0) (2022-11-13)

### Features

- **custom-webpack:** provide `verbose` option ([#1307](https://github.com/just-jeb/angular-builders/issues/1307)) ([fb5c228](https://github.com/just-jeb/angular-builders/commit/fb5c2286524a2e6a05dab755d3cd5066168b194a))

## [14.0.2-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.1...@angular-builders/custom-webpack@14.0.2-beta.0) (2022-11-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [14.0.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.1-beta.2...@angular-builders/custom-webpack@14.0.1) (2022-08-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [14.0.1-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.1-beta.1...@angular-builders/custom-webpack@14.0.1-beta.2) (2022-08-19)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [14.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.1-beta.0...@angular-builders/custom-webpack@14.0.1-beta.1) (2022-08-18)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [14.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.0...@angular-builders/custom-webpack@14.0.1-beta.0) (2022-06-27)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [14.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@14.0.0-beta.0...@angular-builders/custom-webpack@14.0.0) (2022-06-13)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [14.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.1.0...@angular-builders/custom-webpack@14.0.0-beta.0) (2022-06-09)

### ⚠ BREAKING CHANGES

- **deps:** update to Angular CLI 14 and Jest 28

### Miscellaneous Chores

- **deps:** update to Angular CLI 14 and Jest 28 ([3b09c27](https://github.com/just-jeb/angular-builders/commit/3b09c27bca0830c4fbd934c9b628df232149a948))

## [13.1.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.1.0-beta.0...@angular-builders/custom-webpack@13.1.0) (2022-01-31)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [13.1.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.1-beta.2...@angular-builders/custom-webpack@13.1.0-beta.0) (2022-01-30)

### Features

- **custom-webpack:** support ESM ([#1117](https://github.com/just-jeb/angular-builders/issues/1117)) ([9d8cd2d](https://github.com/just-jeb/angular-builders/commit/9d8cd2d9a5ee8ad859c2b89203e6450c4be16502))

### [13.0.1-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.1-beta.1...@angular-builders/custom-webpack@13.0.1-beta.2) (2022-01-19)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [13.0.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.1-beta.0...@angular-builders/custom-webpack@13.0.1-beta.1) (2022-01-18)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [13.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.0...@angular-builders/custom-webpack@13.0.1-beta.0) (2021-12-16)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [13.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.0-beta.2...@angular-builders/custom-webpack@13.0.0) (2021-11-09)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [13.0.0-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.0-beta.1...@angular-builders/custom-webpack@13.0.0-beta.2) (2021-11-09)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [13.0.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@13.0.0-beta.0...@angular-builders/custom-webpack@13.0.0-beta.1) (2021-11-08)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [13.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.3...@angular-builders/custom-webpack@13.0.0-beta.0) (2021-11-07)

### ⚠ BREAKING CHANGES

- version 13 (#1051)

### Miscellaneous Chores

- version 13 ([#1051](https://github.com/just-jeb/angular-builders/issues/1051)) ([1a8157c](https://github.com/just-jeb/angular-builders/commit/1a8157c0ab7d3fc535c00909e449f00c85813682))

### [12.1.3](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.3-beta.1...@angular-builders/custom-webpack@12.1.3) (2021-09-30)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [12.1.3-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.3-beta.0...@angular-builders/custom-webpack@12.1.3-beta.1) (2021-09-29)

### Bug Fixes

- **custom-webpack:** warn about multitple tsconfigs for custom config ([#1041](https://github.com/just-jeb/angular-builders/issues/1041)) ([74f3bc9](https://github.com/just-jeb/angular-builders/commit/74f3bc99e15a78a9e1bf669b3cb553ed77756aa1))

### [12.1.3-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.2...@angular-builders/custom-webpack@12.1.3-beta.0) (2021-09-29)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [12.1.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.2-beta.0...@angular-builders/custom-webpack@12.1.2) (2021-09-08)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [12.1.2-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.1...@angular-builders/custom-webpack@12.1.2-beta.0) (2021-09-07)

### Bug Fixes

- **custom-webpack:** register ts-node only once ([#1035](https://github.com/just-jeb/angular-builders/issues/1035)) ([359a4c4](https://github.com/just-jeb/angular-builders/commit/359a4c4c6200bbe522516c9c7eda30614b2ede3c)), closes [#1031](https://github.com/just-jeb/angular-builders/issues/1031) [#1031](https://github.com/just-jeb/angular-builders/issues/1031) [#1031](https://github.com/just-jeb/angular-builders/issues/1031)

### [12.1.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.1-beta.0...@angular-builders/custom-webpack@12.1.1) (2021-08-18)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [12.1.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.0...@angular-builders/custom-webpack@12.1.1-beta.0) (2021-07-01)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [12.1.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.1.0-beta.0...@angular-builders/custom-webpack@12.1.0) (2021-06-08)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [12.1.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.0.1-beta.0...@angular-builders/custom-webpack@12.1.0-beta.0) (2021-06-07)

### Features

- **jest:** update to jest-preset-angular@9 ([#913](https://github.com/just-jeb/angular-builders/issues/913)) ([6bd90f8](https://github.com/just-jeb/angular-builders/commit/6bd90f898289466832f91cde9e1304955a7d43e3))

### [12.0.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.0.0...@angular-builders/custom-webpack@12.0.1-beta.0) (2021-05-27)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [12.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@12.0.0-beta.0...@angular-builders/custom-webpack@12.0.0) (2021-05-21)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [12.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.2-beta.0...@angular-builders/custom-webpack@12.0.0-beta.0) (2021-05-14)

### ⚠ BREAKING CHANGES

- **deps:** update to angular 12

- chore(deps): update to node 12.14 on CI

- Update html-webpack-plugin in example

### Miscellaneous Chores

- **deps:** update to angular 12 ([#980](https://github.com/just-jeb/angular-builders/issues/980)) ([ad2772b](https://github.com/just-jeb/angular-builders/commit/ad2772b33d6b62806e791dd908696945a77e7a98)), closes [#972](https://github.com/just-jeb/angular-builders/issues/972)

### [11.1.2-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.1...@angular-builders/custom-webpack@11.1.2-beta.0) (2021-05-07)

### Bug Fixes

- **custom-webpack:** specify possible types of customWebpackConfig values ([#971](https://github.com/just-jeb/angular-builders/issues/971)) ([01f5427](https://github.com/just-jeb/angular-builders/commit/01f542752ee1573618c48984530848c605b87753))

### [11.1.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.1-beta.1...@angular-builders/custom-webpack@11.1.1) (2021-03-09)

**Note:** Version bump only for package @angular-builders/custom-webpack

### [11.1.1-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.1-beta.0...@angular-builders/custom-webpack@11.1.1-beta.1) (2021-03-04)

### Bug Fixes

- target option typing bug ([a80f3d3](https://github.com/just-jeb/angular-builders/commit/a80f3d32b3f2abd0d5e0c5be37dfda23a2df3a16))
- use karma-coverage instead of karma-coverage-istanbul-reporter ([6c2ea5b](https://github.com/just-jeb/angular-builders/commit/6c2ea5b70e0640c6c278a0e1ab18021efad27fd8))
- use puppeteer for karma testing browser bin to avoid using none-existing local binary ([79894c2](https://github.com/just-jeb/angular-builders/commit/79894c2d3a4b849b176ac927e00513acfca5ebad))

### [11.1.1-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.0...@angular-builders/custom-webpack@11.1.1-beta.0) (2021-03-04)

### Bug Fixes

- **custom-webpack:** change `ts-node` compilation target to include TS features ([#941](https://github.com/just-jeb/angular-builders/issues/941)) ([88ad0f5](https://github.com/just-jeb/angular-builders/commit/88ad0f59e3bce9257df84b8741f86bb0b76c7da8))

## [11.1.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.0-beta.2...@angular-builders/custom-webpack@11.1.0) (2021-02-26)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [11.1.0-beta.2](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.0-beta.1...@angular-builders/custom-webpack@11.1.0-beta.2) (2021-02-15)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [11.1.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.1.0-beta.0...@angular-builders/custom-webpack@11.1.0-beta.1) (2021-02-14)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 11.1.0-beta.0 (2021-02-03)

### Features

- **custom-webpack:** use application tsconfig file for indexTransform and customWebpackConfig ([#879](https://github.com/just-jeb/angular-builders/issues/879)) ([c85cd10](https://github.com/just-jeb/angular-builders/commit/c85cd103af6047fefbea273ace1d9446829f3651))

### 11.0.1-beta.4 (2021-02-03)

**Note:** Version bump only for package @angular-builders/custom-webpack

### 11.0.1-beta.3 (2021-02-03)

**Note:** Version bump only for package @angular-builders/custom-webpack

### 11.0.1-beta.2 (2021-02-03)

**Note:** Version bump only for package @angular-builders/custom-webpack

### 11.0.1-beta.1 (2021-01-14)

**Note:** Version bump only for package @angular-builders/custom-webpack

### 11.0.1-beta.0 (2020-12-27)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [11.0.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@11.0.0-beta.6...@angular-builders/custom-webpack@11.0.0) (2020-12-27)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 11.0.0-beta.6 (2020-12-27)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 11.0.0-beta.5 (2020-12-22)

### Bug Fixes

- **custom-webpack:** allow merging loader name with loader object ([#912](https://github.com/just-jeb/angular-builders/issues/912)) ([a89a35d](https://github.com/just-jeb/angular-builders/commit/a89a35d30276a3d284d304ee710442ee03da351b))

## 11.0.0-beta.4 (2020-12-16)

### Bug Fixes

- **custom-webpack:** fix loaders merge scenario ([#909](https://github.com/just-jeb/angular-builders/issues/909)) ([0f0ad3d](https://github.com/just-jeb/angular-builders/commit/0f0ad3d174ea589538c4474b0509ad3b5f925bf1))

## 11.0.0-beta.3 (2020-12-15)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 11.0.0-beta.2 (2020-12-14)

**Note:** Version bump only for package @angular-builders/custom-webpack

## [11.0.0-beta.1](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@10.1.0-beta.0...@angular-builders/custom-webpack@11.0.0-beta.1) (2020-11-17)

### ⚠ BREAKING CHANGES

- **deps:** update to angular 11 (#874)

### Miscellaneous Chores

- **deps:** update to angular 11 ([#874](https://github.com/just-jeb/angular-builders/issues/874)) ([e0900dd](https://github.com/just-jeb/angular-builders/commit/e0900dd5e89750a6d7c129ce82d71354dc8882be)), closes [#854](https://github.com/just-jeb/angular-builders/issues/854) [#873](https://github.com/just-jeb/angular-builders/issues/873)

## [11.0.0-beta.0](https://github.com/just-jeb/angular-builders/compare/@angular-builders/custom-webpack@10.1.0-beta.0...@angular-builders/custom-webpack@11.0.0-beta.0) (2020-11-17)

### ⚠ BREAKING CHANGES

- **deps:** update to angular 11 (#874)

### Miscellaneous Chores

- **deps:** update to angular 11 ([#874](https://github.com/just-jeb/angular-builders/issues/874)) ([e0900dd](https://github.com/just-jeb/angular-builders/commit/e0900dd5e89750a6d7c129ce82d71354dc8882be)), closes [#854](https://github.com/just-jeb/angular-builders/issues/854) [#873](https://github.com/just-jeb/angular-builders/issues/873)

## 10.1.0-beta.0 (2020-09-10)

- feat(custom-webpack): add extract-i18n builder (#832) ([15f95d0](https://github.com/just-jeb/angular-builders/commit/15f95d0)), closes [#832](https://github.com/just-jeb/angular-builders/issues/832)

## <small>10.0.2-beta.0 (2020-09-09)</small>

- Fix CHANGELOG links (#834) ([001b4ab](https://github.com/just-jeb/angular-builders/commit/001b4ab)), closes [#834](https://github.com/just-jeb/angular-builders/issues/834)

## <small>10.0.1 (2020-09-09)</small>

**Note:** Version bump only for package @angular-builders/custom-webpack

## <small>10.0.1-beta.1 (2020-09-06)</small>

- chore: update dependencies (#831) ([b475080](https://github.com/just-jeb/angular-builders/commit/b475080)), closes [#831](https://github.com/just-jeb/angular-builders/issues/831)

## <small>10.0.1-beta.0 (2020-09-01)</small>

- chore(deps): bump ts-node from 8.10.2 to 9.0.0 ([7de38ff](https://github.com/just-jeb/angular-builders/commit/7de38ff))

## 10.0.0 (2020-07-21)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 10.0.0-beta.1 (2020-07-13)

- feat(custom-webpack): export common (#793) ([1cb73d4](https://github.com/just-jeb/angular-builders/commit/1cb73d4)), closes [#793](https://github.com/just-jeb/angular-builders/issues/793)

## 10.0.0-beta.0 (2020-06-25)

- build!: update to Angular 10 (#782) ([409f356](https://github.com/just-jeb/angular-builders/commit/409f356)), closes [#782](https://github.com/just-jeb/angular-builders/issues/782)

## <small>9.2.1-beta.0 (2020-06-23)</small>

- fix(custom-webpack): schema validation error ([fe1cda0](https://github.com/just-jeb/angular-builders/commit/fe1cda0))

## 9.2.0 (2020-06-23)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 9.2.0-beta.0 (2020-04-15)

- docs(custom-webpack): update README ([0b81440](https://github.com/just-jeb/angular-builders/commit/0b81440))
- feat(custom-webpack): pass target options to custom webpack config function (#721) ([7a44528](https://github.com/just-jeb/angular-builders/commit/7a44528)), closes [#721](https://github.com/just-jeb/angular-builders/issues/721) [#683](https://github.com/just-jeb/angular-builders/issues/683)

## 9.1.0 (2020-04-05)

**Note:** Version bump only for package @angular-builders/custom-webpack

## 9.1.0-beta.1 (2020-03-29)

- fix: adjust devkit version range to fit 0.9xx.0 (#709) ([99e061f](https://github.com/just-jeb/angular-builders/commit/99e061f)), closes [#709](https://github.com/just-jeb/angular-builders/issues/709)

## 9.1.0-beta.0 (2020-02-27)

- feat(custom-webpack): support TS for indexTransform (#689) ([f97905c](https://github.com/just-jeb/angular-builders/commit/f97905c)), closes [#689](https://github.com/just-jeb/angular-builders/issues/689)

## <small>9.0.1-beta.0 (2020-02-23)</small>

- docs: minor fixes (#688) ([7cd52f8](https://github.com/just-jeb/angular-builders/commit/7cd52f8)), closes [#688](https://github.com/just-jeb/angular-builders/issues/688)

## 9.0.0 (2020-02-23)

- ci(release): publish ([f0ce8bc](https://github.com/just-jeb/angular-builders/commit/f0ce8bc))
- docs: update README and MIGRATION for v9 (#685) ([92ec06d](https://github.com/just-jeb/angular-builders/commit/92ec06d)), closes [#685](https://github.com/just-jeb/angular-builders/issues/685)

## 9.0.0-beta.2 (2020-02-23)

- docs: update README and MIGRATION for v9 (#685) ([92ec06d](https://github.com/just-jeb/angular-builders/commit/92ec06d)), closes [#685](https://github.com/just-jeb/angular-builders/issues/685)

## 9.0.0-beta.1 (2020-01-28)

- docs: add 'next' tag badges (#672) ([441adec](https://github.com/just-jeb/angular-builders/commit/441adec)), closes [#672](https://github.com/just-jeb/angular-builders/issues/672)

## 9.0.0-beta.0 (2020-01-04)

- ci: use verdaccio for e2e ([23f9235](https://github.com/just-jeb/angular-builders/commit/23f9235))
- build!: direct dependency on @angular-devkit 9 ([6f0ac12](https://github.com/just-jeb/angular-builders/commit/6f0ac12))

## [8.4.1](https://github.com/just-jeb/angular-builders/tree/master/packages/custom-webpack/compare/@angular-builders/custom-webpack@8.4.0...@angular-builders/custom-webpack@8.4.1) (2019-11-29)

### Bug Fixes

- **custom-webpack:** support exporting function in config written in TS ([#627](https://github.com/just-jeb/angular-builders/issues/627)) ([9ecde07](https://github.com/just-jeb/angular-builders/commit/9ecde07adc80291993d59a363ce7330996bde1f4))

# [8.4.0](https://github.com/just-jeb/angular-builders/tree/master/packages/custom-webpack/compare/@angular-builders/custom-webpack@8.3.0...@angular-builders/custom-webpack@8.4.0) (2019-11-19)

### Features

- **custom-webpack:** support Webpack config written in TS ([#626](https://github.com/just-jeb/angular-builders/issues/626)) ([479fa0b](https://github.com/just-jeb/angular-builders/commit/479fa0bb1664ec618d482c15f0e52ba9d58acb07))
