//1 import json-server
const jsonServer = require("json-server")


// 2  Create server for running  json file
const RBServer = jsonServer.create()


// 3 setup route/path for json  file 
const router = jsonServer.router("db.json")

// create middleware
const middleware = jsonServer.defaults()


// create port to run server
const PORT = 3000

// user middleware , router and port tto server
RBServer.use(middleware)
RBServer.use(router)

// run server at given port

RBServer.listen(PORT,()=>{
    console.log(`Server Stated at port :${PORT}`);
    
})