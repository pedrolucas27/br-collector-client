const { credentials } = require("@grpc/grpc-js");

const { RDAClient } = require("../../resources/generated/rda_grpc_pb");
const {
  RequestHost,
  RequestItemId,
  RequestServer,
  RequestConnection,
  RequestNode
} = require("../../resources/generated/rda_pb");

class GRPCClient {
  constructor(host = "localhost", port = 5050, serviceName = "RDAClient") {
    const address = `${host}:${port}`;
    this.client = new RDAClient(address, credentials.createInsecure());
  }
  
  setConfig(host, port) {
    this.host = host;
    this.port = port;
    this.address = `${host}:${port}`;
    this.client = new RDAClient(this.address, credentials.createInsecure());
  }

  getConfig() {
    return {
      host: this.host,
      port: this.port,
      address: this.address
    };
  }

  listServers(hostname = "localhost") {
    return new Promise((resolve, reject) => {
      const request = new RequestHost();
      request.setHostname(hostname);

      this.client.listServers(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }

  connect(hostname, server) {
    return new Promise((resolve, reject) => {
      const request = new RequestServer();
      request.setHostname(hostname);
      request.setServer(server);

      this.client.connect(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }

  readCurrentValue(connectionId, itemId) {
    return new Promise((resolve, reject) => {
      const request = new RequestItemId();
      request.setConnectionid(connectionId);
      request.setItemid(itemId);

      this.client.readCurrentValue(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }

  getItemProperties(connectionId, itemId) {
    return new Promise((resolve, reject) => {
      const request = new RequestItemId();
      request.setConnectionid(connectionId);
      request.setItemid(itemId);

      this.client.getItemProperties(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }

  disconnect(connectionId) {
    return new Promise((resolve, reject) => {
      const request = new RequestConnection();
      request.setConnectionid(connectionId);

      this.client.disconnect(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }

  browseNode(connectionId, node){
    return new Promise((resolve, reject) => {
      const request = new RequestNode();
      request.setConnectionid(connectionId);
      request.setNode(node);

      this.client.browseNode(request, (err, response) => {
        if (err) return reject(err);
        resolve(response.toObject());
      });
    });
  }
}

/*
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
*/

export { GRPCClient };

