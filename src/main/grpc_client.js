const { credentials } = require("@grpc/grpc-js");

const { RDAClient } = require("../../resources/generated/rda_grpc_pb");
const {
  RequestHost,
  RequestItemId,
  RequestServer,
  RequestConnection,
} = require("../../resources/generated/rda_pb");

const client = new RDAClient("localhost:5050", credentials.createInsecure());

const listServers = (hostname = "localhost") => {
  return new Promise((resolve, reject) => {
    const request = new RequestHost();
    request.setHostname(hostname);

    client.listServers(request, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response.toObject());
      }
    });
  });
};

const connect = (hostname, server) => {
  return new Promise((resolve, reject) => {
    const request = new RequestServer();
    request.setHostname(hostname);
    request.setServer(server);

    client.connect(request, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response.toObject());
      }
    });
  });
};

const readCurrentValue = (connectionId, itemId) => {
  return new Promise((resolve, reject) => {
    const request = new RequestItemId();
    request.setConnectionid(connectionId);
    request.setItemid(itemId);

    client.readCurrentValue(request, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response.toObject());
      }
    });
  });
};

const getItemProperties = (connectionId, itemId) => {
  return new Promise((resolve, reject) => {
    const request = new RequestItemId();
    request.setConnectionid(connectionId);
    request.setItemid(itemId);

    client.getItemProperties(request, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response.toObject());
      }
    });
  });
};

const disconnect = (connectionId) => {
  return new Promise((resolve, reject) => {
    const request = new RequestConnection();
    request.setConnectionid(connectionId);

    client.disconnect(request, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response.toObject());
      }
    });
  });
};

export {
  connect, disconnect, getItemProperties,
  listServers,
  readCurrentValue
};

