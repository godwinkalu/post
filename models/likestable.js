'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class likesTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  const{v4:uuidv4}=require("uuid")
  likesTable.init({
    id:{type:DataTypes.UUID,primaryKey:true,defaultValue:uuidv4},
    postId: {type:DataTypes.UUID,references:"postTables", key:"id"},
    email: {type:DataTypes.STRING, unique:true,allowNull:false},
    likeCount:DataTypes.INTEGER,
    
  }, {
    sequelize,
    modelName: 'likesTable',
  });
  return likesTable;
};