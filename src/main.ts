import process from "process";
import App from "./core/App";

const {app} = new App();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

export default  app;