FROM node:14.11.0-alpine
RUN mkdir /app
WORKDIR /app
COPY package.json package-lock.json /app/
RUN npm install
COPY . /app
EXPOSE 80
CMD [ "npm", "run", "dev"]