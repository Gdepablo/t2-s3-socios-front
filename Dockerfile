FROM node:20-alpine3.17 AS builder


WORKDIR /app
COPY ./ /app/
RUN npm install

RUN npm run build --prod 


FROM nginx:stable-alpine
COPY --from=builder /app/dist/socios-front /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
