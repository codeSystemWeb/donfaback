import { DataTypes } from "sequelize";
import { sequelize } from "../config/database";
import { Category } from "./Category";

export const Post = sequelize.define("posts", {
  title: DataTypes.STRING,
  slug: DataTypes.STRING,
  summary: DataTypes.TEXT,
  content: DataTypes.TEXT("long"),
  cover: DataTypes.STRING,
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  author: DataTypes.STRING,
});

Post.belongsTo(Category, { foreignKey: "category_id", as: "category" });