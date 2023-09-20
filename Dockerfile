FROM alpine:3.18

RUN mkdir -p /home/angular-app
WORKDIR /home/angular-app
COPY . /home/angular-app

RUN apk update
RUN apk fix
RUN apk add nodejs
RUN apk add npm
RUN apk add git


WORKDIR /home/angular-app/socios-front
RUN npm install -g @angular/cli
RUN npm install -g typescript
RUN npm install

EXPOSE 4200

CMD ["ng", "serve", "--host", "0.0.0.0", "--disable-host-check"]
