module.exports = (sequelize, DataTypes) => {
  const Step = sequelize.define("Step", {
    stepNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Step.associate = (models) => {
    Step.belongsTo(models.Recipe);
  };
  return Step;
};
