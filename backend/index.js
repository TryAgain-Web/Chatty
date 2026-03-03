 const express = require('express');
 const bodayParser = require('body-parser');
 const app = express();
 const ports = process.env.PORT || 3000;
 app.use(bodyParser.json());
 app.use((req, res, next) => 
 app.listen(ports, () => console.log(`Server is running on port ${ports}`));
