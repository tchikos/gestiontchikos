const mongoose = require("mongoose");

const UsrSchema = new mongoose.Schema({
    usrName: {
        type: String,
        required: true,
    },

});

module.exports  = mongoose.model("Usr", UsrSchema);
