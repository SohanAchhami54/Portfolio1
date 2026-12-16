# Portfolio: local commands
#
# One entry point for everything you run by hand. Run `make` on its own for the list.
#
# Every target delegates to an npm script in package.json, which stays the single place a
# command is defined. Vercel and any CI call the npm scripts directly; this file only gives
# them short, discoverable names. Never put a command here that has no npm script behind it.
#
# Dependencies install themselves: any target that needs node_modules reinstalls from the
# lockfile when package-lock.json is newer than the last install (e.g. after pulling a
# dependency change), so a stale node_modules never gets used by mistake.

.DEFAULT_GOAL := help
.PHONY: help install dev build start lint lint-fix typecheck format format-check check

help:
	@echo "Portfolio commands"
	@echo ""
	@echo "  Setup"
	@echo "    make install        install dependencies from the lockfile (npm ci)"
	@echo ""
	@echo "  Develop"
	@echo "    make dev            start the dev server on http://localhost:3000"
	@echo "    make build          production build"
	@echo "    make start          serve the production build (run make build first)"
	@echo ""
	@echo "  Quality"
	@echo "    make lint           ESLint"
	@echo "    make lint-fix       ESLint with autofix"
	@echo "    make typecheck      TypeScript, no emit"
	@echo "    make format         Prettier, write changes"
	@echo "    make format-check   Prettier, check only"
	@echo "    make check          lint + typecheck + format-check + build. Run before every commit."

# ---------------------------------------------------------------------------------
# Setup
# ---------------------------------------------------------------------------------
# node_modules is a real file target: it is rebuilt only when the lockfile changes.
# `touch` stamps it so make sees the install as newer than the lockfile.
node_modules: package-lock.json
	npm ci
	@touch node_modules

install:
	npm ci
	@touch node_modules

# ---------------------------------------------------------------------------------
# Develop
# ---------------------------------------------------------------------------------
dev: node_modules
	npm run dev

build: node_modules
	npm run build

# `next start` serves whatever is in .next, so refuse when there is no build instead of
# failing later with a less obvious error.
start: node_modules
	@if [ ! -f .next/BUILD_ID ]; then echo "❌ No production build found. Run 'make build' first."; exit 1; fi
	npm run start

# ---------------------------------------------------------------------------------
# Quality
# ---------------------------------------------------------------------------------
lint: node_modules
	npm run lint

lint-fix: node_modules
	npm run lint:fix

typecheck: node_modules
	npm run typecheck

format: node_modules
	npm run format

format-check: node_modules
	npm run format:check

check: node_modules
	npm run check
