FROM node:20-alpine3.17 AS builder

RUN mkdir -p /app
COPY ./ /app/
WORKDIR /app
RUN npm install

RUN npm run build --prod 


FROM nginx:stable-alpine
RUN ls -l
COPY --from=builder /app/dist/* /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
