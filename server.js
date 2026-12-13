const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb://oadambek_db_user:Adambek7295@ac-pgnqmhi-shard-00-00.1g7o0vt.mongodb.net:27017,ac-pgnqmhi-shard-00-01.1g7o0vt.mongodb.net:27017,ac-pgnqmhi-shard-00-02.1g7o0vt.mongodb.net:27017/?ssl=true&replicaSet=atlas-z62732-shard-0&authSource=admin"

mongodb.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
},
 (err, client) => {
    if(err) console.log("ERROR on connection Mongodb", err.message);
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;
        const app = require("./app");
         const server = http.createServer(app);
         let PORT = 3005;
        server.listen(PORT, function () {
          console.log(
            `The server is running successfuly on port: ${PORT} http://localhost:${PORT}`
        );
        });
       }
    } 
);
