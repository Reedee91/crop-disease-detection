import api from "./api/axios";

api.get("/crops/")
  .then((response) => {
    console.log("Backend Connected Successfully!");
    console.log(response.data);
  })
  .catch((error) => {
    console.log("Backend Connection Failed!");
    console.log(error);
  });