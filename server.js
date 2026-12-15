const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  " mongodb+srv://oadambek_db_user:wJO0Rsf2cKNko1LG@adam.1g7o0vt.mongodb.net/ ";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection Mongodb", err.message);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3005;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfuly on port: ${PORT} http://localhost:${PORT}`,
        );
      });
    }
  },
);
