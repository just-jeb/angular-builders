# CI & Workflows

> GitHub Actions workflows and PR/issue templates for the angular-builders monorepo.

## At a Glance

|                  |                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------- |
| **Type**         | Capability Domain                                                                        |
| **Owns**         | CI pipeline (`ci.yml`), auto-approve workflow, Angular update workflow, GitHub templates |
| **Does NOT own** | Build scripts (`../scripts/`), builder logic (`../packages/`)                            |
| **Users**        | CI pipeline, maintainers managing releases and PRs                                       |

## Navigation

- Parent: [`../AGENTS.md`](../AGENTS.md)
- Related: [`../scripts/AGENTS.md`](../scripts/AGENTS.md) -- scripts consumed by CI (test discovery, publish, version updates)

## Tribal Knowledge

**`ci-pass` gate job -- why it exists:** Branch protection needs a single stable status check name. The integration matrix generates ~41 dynamic job names that can't be individually required. `ci-pass` aggregates them into one check.

**`ci-pass` `if: always()` is load-bearing:** Without it, when integration is skipped (no tests discovered), GitHub skips `ci-pass` too. Branch protection then hangs forever waiting for a status that will never arrive.

**Puppeteer cache warming:** Chrome downloads lazily on first use, not during `yarn install`. The build job explicitly triggers the download so Chrome is included in the dependency cache for integration jobs that run Karma tests.

**`ci:full` label -- when to apply:** Apply when changes touch shared infra (root configs, `common`, `scripts/`) where Turbo's affected-package filter may miss downstream breakage. The `labeled` event type on `pull_request` is required for this to work on already-open PRs -- without it, adding the label after PR creation has no effect.

**Auto-approve runs on `pull_request`:** GitHub blocks `pull_request_target` on public repos by default, and the run then ends in `startup_failure`. The job only covers branches in this repo, because a fork's token is read-only; fork PRs need a manual review.

**Yarn's age gate:** Yarn refuses npm versions younger than a day (`npmMinimalAgeGate`, 1440 minutes by default), so an install of a fresh release fails with "All versions satisfying ... are quarantined". `minimumReleaseAge` in `renovate.json` matches it, so Renovate waits before opening the PR.

**Node version:** `.nvmrc` holds the minimum Node of the current Angular major, and every workflow reads it (`node-version-file`; `update.yml` too). Renovate holds `node` and `@types/node` below the next major (`renovate.json`), so PRs like "update node.js to v26" are closed, not merged. The hold moves forward through `scripts/check-node-version.js` (run in the `ci.yml` build job and as `yarn check:node`): when an Angular update raises the minimum in `@angular/build`'s `engines`, CI fails with the exact `.nvmrc` value to set. Steps are in `docs/runbooks/angular-major-upgrade.md`, step 4.
