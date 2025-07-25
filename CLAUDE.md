# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

link-shrink is a URL shortening service project. This is a fresh project with minimal initial setup.

## Package Management

This project uses **pnpm** (version 10.17.1) as the package manager. Always use pnpm for dependency management:

```bash
# Install dependencies
pnpm install

# Add a new dependency
pnpm add <package-name>

# Add a dev dependency
pnpm add -D <package-name>

# Remove a dependency
pnpm remove <package-name>
```

## Custom Agent Configurations

This project has two specialized Claude Code agents configured in `.claude/agents/`:

### 1. fullstack-developer (Opus model)

Use this agent for:

- Complete full-stack application development
- API integration and implementation
- Database design and integration
- End-to-end feature implementation
- Authentication and authorization flows

The agent specializes in:

- **Frontend**: React/Next.js, TypeScript, Tailwind CSS, state management (Redux Toolkit, Zustand, React Query)
- **Backend**: Node.js/Express, Python/FastAPI, authentication (JWT, OAuth 2.0, NextAuth.js), API design
- **Database**: PostgreSQL, MongoDB, Redis, with proper data modeling

### 2. database-architect (Opus model)

Use this agent for:

- Database architecture and design decisions
- Data modeling and schema design
- Scalability planning (sharding, replication, partitioning)
- Choosing between SQL vs NoSQL
- Microservices data patterns (database per service, CQRS, event sourcing)

The agent specializes in:

- Domain-driven database design
- Performance optimization (indexes, query optimization)
- Polyglot persistence strategies
- Migration strategies with rollback support
- Database technology selection

## Expected Architecture

Based on the project name and agent configurations, this project is designed to be a URL shortening service with:

1. **URL shortening functionality**: Store original URLs and generate short codes
2. **Redirect service**: Fast lookup and redirection from short codes to original URLs
3. **Analytics**: Track click counts, referrers, geographic data, timestamps
4. **API layer**: RESTful API for creating, retrieving, and managing short links
5. **Authentication**: User accounts for managing their short links

### Key Technical Considerations for URL Shortening

When implementing:

- **Short code generation**: Use a strategy like base62 encoding or random string generation with collision detection
- **Database design**: Optimize for fast lookups (indexed short codes), consider using Redis for caching hot links
- **Redirect performance**: Minimize latency for redirects (use caching, database read replicas)
- **Analytics**: Consider separate data store for analytics to avoid slowing down redirects
- **URL validation**: Sanitize and validate user-provided URLs
- **Rate limiting**: Protect against abuse and spam

## Development Workflow

Since this is a new project, typical development commands will be added to package.json as the project evolves. Common commands to implement:

```json
{
  "scripts": {
    "dev": "Start development server",
    "build": "Build for production",
    "test": "Run tests",
    "lint": "Run linter",
    "format": "Format code"
  }
}
```
