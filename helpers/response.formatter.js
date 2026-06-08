const { response } = require("express");

module.exports = {
  // response merupakan key dari object module.exports yg berisi anonimus function (array)
  response: (status, message, data) => {
    if (data) {
      // jika response menghasilkan data
      return {
        status: status,
        message: message,
        data: data,
      };
    } else {
      // jika response tdk menghasilkan data misalnya error validasi, delete data
      return {
        status: status,
        message: message,
      };
    }
  },
};
