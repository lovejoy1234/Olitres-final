module.exports = (sequelize, DataTypes) => {
  const Recipe = sequelize.define("Recipe", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    prepTime: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cookTime: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    serving: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });
  Recipe.associate = (models) => {
    Recipe.belongsTo(models.User);
    Recipe.hasMany(models.Ingredient);
    Recipe.hasMany(models.Step);
    Recipe.hasMany(models.Favorite);
  };
  return Recipe;
};
