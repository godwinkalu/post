'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class postTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association herecommenttable
      this.hasMany(models.likesTable,{foreignKey:"postId", as:"total number of likes"})
    }
  } 
  const{v4:uuidv4}=require("uuid")
  postTable.init({
    id:{type:DataTypes.UUID,primaryKey:true,defaultValue:uuidv4},
    title: DataTypes.STRING,
    author: DataTypes.STRING,
    email: DataTypes.STRING,
    description:DataTypes.STRING
  }, {
    sequelize,
    modelName: 'postTable',
  });
  return postTable;
};