const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const service = sequelize.define("service", {

    id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  service_cost: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});


module.exports = service;
