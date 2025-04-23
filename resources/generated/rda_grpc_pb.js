// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var rda_pb = require('./rda_pb.js');
var google_protobuf_timestamp_pb = require('google-protobuf/google/protobuf/timestamp_pb.js');

function serialize_Bool(arg) {
  if (!(arg instanceof rda_pb.Bool)) {
    throw new Error('Expected argument of type Bool');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Bool(buffer_arg) {
  return rda_pb.Bool.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Bools(arg) {
  if (!(arg instanceof rda_pb.Bools)) {
    throw new Error('Expected argument of type Bools');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Bools(buffer_arg) {
  return rda_pb.Bools.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Connection(arg) {
  if (!(arg instanceof rda_pb.Connection)) {
    throw new Error('Expected argument of type Connection');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Connection(buffer_arg) {
  return rda_pb.Connection.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Group(arg) {
  if (!(arg instanceof rda_pb.Group)) {
    throw new Error('Expected argument of type Group');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Group(buffer_arg) {
  return rda_pb.Group.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ItemProperties(arg) {
  if (!(arg instanceof rda_pb.ItemProperties)) {
    throw new Error('Expected argument of type ItemProperties');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ItemProperties(buffer_arg) {
  return rda_pb.ItemProperties.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ItemResponse(arg) {
  if (!(arg instanceof rda_pb.ItemResponse)) {
    throw new Error('Expected argument of type ItemResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ItemResponse(buffer_arg) {
  return rda_pb.ItemResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Nodes(arg) {
  if (!(arg instanceof rda_pb.Nodes)) {
    throw new Error('Expected argument of type Nodes');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Nodes(buffer_arg) {
  return rda_pb.Nodes.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestConnection(arg) {
  if (!(arg instanceof rda_pb.RequestConnection)) {
    throw new Error('Expected argument of type RequestConnection');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestConnection(buffer_arg) {
  return rda_pb.RequestConnection.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestGroup(arg) {
  if (!(arg instanceof rda_pb.RequestGroup)) {
    throw new Error('Expected argument of type RequestGroup');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestGroup(buffer_arg) {
  return rda_pb.RequestGroup.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestGroupName(arg) {
  if (!(arg instanceof rda_pb.RequestGroupName)) {
    throw new Error('Expected argument of type RequestGroupName');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestGroupName(buffer_arg) {
  return rda_pb.RequestGroupName.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestHost(arg) {
  if (!(arg instanceof rda_pb.RequestHost)) {
    throw new Error('Expected argument of type RequestHost');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestHost(buffer_arg) {
  return rda_pb.RequestHost.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestItem(arg) {
  if (!(arg instanceof rda_pb.RequestItem)) {
    throw new Error('Expected argument of type RequestItem');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestItem(buffer_arg) {
  return rda_pb.RequestItem.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestItemId(arg) {
  if (!(arg instanceof rda_pb.RequestItemId)) {
    throw new Error('Expected argument of type RequestItemId');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestItemId(buffer_arg) {
  return rda_pb.RequestItemId.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestNode(arg) {
  if (!(arg instanceof rda_pb.RequestNode)) {
    throw new Error('Expected argument of type RequestNode');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestNode(buffer_arg) {
  return rda_pb.RequestNode.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestServer(arg) {
  if (!(arg instanceof rda_pb.RequestServer)) {
    throw new Error('Expected argument of type RequestServer');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestServer(buffer_arg) {
  return rda_pb.RequestServer.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_RequestWrite(arg) {
  if (!(arg instanceof rda_pb.RequestWrite)) {
    throw new Error('Expected argument of type RequestWrite');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_RequestWrite(buffer_arg) {
  return rda_pb.RequestWrite.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Servers(arg) {
  if (!(arg instanceof rda_pb.Servers)) {
    throw new Error('Expected argument of type Servers');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Servers(buffer_arg) {
  return rda_pb.Servers.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_SingleValue(arg) {
  if (!(arg instanceof rda_pb.SingleValue)) {
    throw new Error('Expected argument of type SingleValue');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_SingleValue(buffer_arg) {
  return rda_pb.SingleValue.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_Values(arg) {
  if (!(arg instanceof rda_pb.Values)) {
    throw new Error('Expected argument of type Values');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_Values(buffer_arg) {
  return rda_pb.Values.deserializeBinary(new Uint8Array(buffer_arg));
}


var RDAService = exports.RDAService = {
  listServers: {
    path: '/RDA/listServers',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestHost,
    responseType: rda_pb.Servers,
    requestSerialize: serialize_RequestHost,
    requestDeserialize: deserialize_RequestHost,
    responseSerialize: serialize_Servers,
    responseDeserialize: deserialize_Servers,
  },
  connect: {
    path: '/RDA/connect',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestServer,
    responseType: rda_pb.Connection,
    requestSerialize: serialize_RequestServer,
    requestDeserialize: deserialize_RequestServer,
    responseSerialize: serialize_Connection,
    responseDeserialize: deserialize_Connection,
  },
  isConnected: {
    path: '/RDA/isConnected',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestConnection,
    responseType: rda_pb.Bool,
    requestSerialize: serialize_RequestConnection,
    requestDeserialize: deserialize_RequestConnection,
    responseSerialize: serialize_Bool,
    responseDeserialize: deserialize_Bool,
  },
  browseNode: {
    path: '/RDA/browseNode',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestNode,
    responseType: rda_pb.Nodes,
    requestSerialize: serialize_RequestNode,
    requestDeserialize: deserialize_RequestNode,
    responseSerialize: serialize_Nodes,
    responseDeserialize: deserialize_Nodes,
  },
  createGroup: {
    path: '/RDA/createGroup',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestGroup,
    responseType: rda_pb.Group,
    requestSerialize: serialize_RequestGroup,
    requestDeserialize: deserialize_RequestGroup,
    responseSerialize: serialize_Group,
    responseDeserialize: deserialize_Group,
  },
  existsGroup: {
    path: '/RDA/existsGroup',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestGroupName,
    responseType: rda_pb.Bool,
    requestSerialize: serialize_RequestGroupName,
    requestDeserialize: deserialize_RequestGroupName,
    responseSerialize: serialize_Bool,
    responseDeserialize: deserialize_Bool,
  },
  // não tem na interface do collector
startStream: {
    path: '/RDA/startStream',
    requestStream: false,
    responseStream: true,
    requestType: rda_pb.RequestGroupName,
    responseType: rda_pb.SingleValue,
    requestSerialize: serialize_RequestGroupName,
    requestDeserialize: deserialize_RequestGroupName,
    responseSerialize: serialize_SingleValue,
    responseDeserialize: deserialize_SingleValue,
  },
  // não tem na interface do collector
removeGroup: {
    path: '/RDA/removeGroup',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestGroupName,
    responseType: rda_pb.Bool,
    requestSerialize: serialize_RequestGroupName,
    requestDeserialize: deserialize_RequestGroupName,
    responseSerialize: serialize_Bool,
    responseDeserialize: deserialize_Bool,
  },
  addItems: {
    path: '/RDA/addItems',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestItem,
    responseType: rda_pb.ItemResponse,
    requestSerialize: serialize_RequestItem,
    requestDeserialize: deserialize_RequestItem,
    responseSerialize: serialize_ItemResponse,
    responseDeserialize: deserialize_ItemResponse,
  },
  removeItems: {
    path: '/RDA/removeItems',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestItem,
    responseType: rda_pb.ItemResponse,
    requestSerialize: serialize_RequestItem,
    requestDeserialize: deserialize_RequestItem,
    responseSerialize: serialize_ItemResponse,
    responseDeserialize: deserialize_ItemResponse,
  },
  readCurrentValue: {
    path: '/RDA/readCurrentValue',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestItemId,
    responseType: rda_pb.SingleValue,
    requestSerialize: serialize_RequestItemId,
    requestDeserialize: deserialize_RequestItemId,
    responseSerialize: serialize_SingleValue,
    responseDeserialize: deserialize_SingleValue,
  },
  readCurrentValues: {
    path: '/RDA/readCurrentValues',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestGroupName,
    responseType: rda_pb.Values,
    requestSerialize: serialize_RequestGroupName,
    requestDeserialize: deserialize_RequestGroupName,
    responseSerialize: serialize_Values,
    responseDeserialize: deserialize_Values,
  },
  writeValues: {
    path: '/RDA/writeValues',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestWrite,
    responseType: rda_pb.Bools,
    requestSerialize: serialize_RequestWrite,
    requestDeserialize: deserialize_RequestWrite,
    responseSerialize: serialize_Bools,
    responseDeserialize: deserialize_Bools,
  },
  getItemProperties: {
    path: '/RDA/getItemProperties',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestItemId,
    responseType: rda_pb.ItemProperties,
    requestSerialize: serialize_RequestItemId,
    requestDeserialize: deserialize_RequestItemId,
    responseSerialize: serialize_ItemProperties,
    responseDeserialize: deserialize_ItemProperties,
  },
  disconnect: {
    path: '/RDA/disconnect',
    requestStream: false,
    responseStream: false,
    requestType: rda_pb.RequestConnection,
    responseType: rda_pb.Bool,
    requestSerialize: serialize_RequestConnection,
    requestDeserialize: deserialize_RequestConnection,
    responseSerialize: serialize_Bool,
    responseDeserialize: deserialize_Bool,
  },
};

exports.RDAClient = grpc.makeGenericClientConstructor(RDAService, 'RDA');
