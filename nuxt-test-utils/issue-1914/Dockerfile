FROM node:24

ENV CI=true

RUN corepack enable

WORKDIR /app

COPY . .

ARG HASH=""
RUN pnpm install --update-checksums --no-frozen-lockfile && \
    if [ -n "$HASH" ]; then \
      pnpm add -D "https://pkg.pr.new/nuxt/test-utils/@nuxt/test-utils@${HASH}"; \
    fi

CMD ["pnpm", "test"]
