const axios = require("axios");

setInterval(() => {
  const data = {
    serial: "123456789",
    type: Math.floor(Math.random() * (5 - 1 + 1)) + 1,
    checked: false,
    deviceType: Math.floor(Math.random() * (5 - 1 + 1)) + 1,
  };

  axios.post("http://localhost:8082/alarm", data).catch(() => {});
}, 5000);
