import { DataTypes } from "sequelize";
import { sequelize } from "../config/database";

export const Category = sequelize.define("categories", {
  name: DataTypes.STRING,
});