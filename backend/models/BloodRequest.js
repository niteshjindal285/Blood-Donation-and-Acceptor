'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BloodRequest extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  BloodRequest.init({
    bloodGropup: DataTypes.STRING,
    bloodUnit: DataTypes.STRING,
    city: DataTypes.STRING,
    address: DataTypes.STRING,
    pincode: DataTypes.STRING,
    requesterId: DataTypes.STRING
  }, { 
    sequelize,
    modelName: 'BloodRequest',
  });
  return BloodRequest;
};