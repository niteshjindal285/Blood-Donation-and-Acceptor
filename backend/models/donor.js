'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Donor extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Donor.init({
    fullName: DataTypes.STRING,
      mobile: DataTypes.STRING,
      email: DataTypes.STRING,
      pincode: DataTypes.STRING,
      city: DataTypes.STRING,
      area: DataTypes.STRING,
      gender: DataTypes.STRING,
      bloodGroup: DataTypes.STRING,
      password: DataTypes.STRING,
      adharImage: DataTypes.STRING,
      yourImage: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Donor',
  });
  return Donor;
};