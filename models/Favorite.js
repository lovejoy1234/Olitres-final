module.exports = (sequelize, DataTypes) => {
  const Favorite = sequelize.define("Favorite", {
    SavedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });
  Favorite.associate = (models) => {
    Favorite.belongsTo(models.User);
    Favorite.belongsTo(models.Recipe);
  };

  return Favorite;
};
