FROM node:22.23.5-alpine3.24
RUN apk add --no-cache postgresql-client
WORKDIR /app
COPY server.js .
ARG RELEASE
ENV RELEASE=${RELEASE}
CMD ["node", "server.js"]
