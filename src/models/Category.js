const CategoryModel = (sequelize, DataTypes) => {
    const Category = sequelize.define('Category', {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        }
    }, {
        underscored: true,
        tableName: 'categorys',
        timestamps: false,
    });

    return Category;
};

module.exports = CategoryModel;
