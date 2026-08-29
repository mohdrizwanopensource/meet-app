.PHONY: dev dev-livekit dev-backend dev-frontend build-backend build-frontend help

help:
	@echo "Meet App - Available Commands:"
	@echo "  make dev-livekit   - Start LiveKit server using docker-compose"
	@echo "  make dev-backend   - Start Rust Axum token backend"
	@echo "  make dev-frontend  - Start Svelte 5 Vite frontend"
	@echo "  make build         - Build both backend and frontend"

dev-livekit:
	docker compose up -d

dev-backend:
	cd meet-backend && cargo run

dev-frontend:
	cd meet-frontend && pnpm dev --host

build-backend:
	cd meet-backend && cargo build --release

build-frontend:
	cd meet-frontend && pnpm build

build: build-backend build-frontend
