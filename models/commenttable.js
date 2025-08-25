'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class commentTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
this.belongsTo(models.postTable,{foreignKey:"postId", as:"all comment"})
    }
  }
  commentTable.init({
      id:{type:DataTypes.UUID,defaultValue:DataTypes.UUIDV4,primaryKey:true},

     postId: {type:DataTypes.UUID,references:"postTables", key:"id"},
    comments: DataTypes.STRING,
    email: {type:DataTypes.STRING,unique:true,allowNull:false}
  }, {
    sequelize,
    modelName: 'commentTable',
  });
  return commentTable;
};