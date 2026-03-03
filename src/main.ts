import process from "process";
import dotenv from "dotenv";
import App from "./core/App";

dotenv.config({path: process.argv?.[2] === "production" ? ".env.production" : ".env"});

const {app} = new App();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

export default  app;