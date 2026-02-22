import { Request, Response } from "express";
import {Category} from "../models/Category";
import slugify from "slugify";

class CategoryController {
  async index(req: Request, res: Response) {
    try {
      const categories = await Category.findAll({
        order: [["id", "DESC"]],
      });

      return res.json(categories);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar categorias" });
    }
  }

  async store(req: Request, res: Response) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: "Nome é obrigatório" });
      }

      const slug = slugify(name, { lower: true });

      const category = await Category.create({
        name,
        slug,
      });

      return res.status(201).json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar categoria" });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      const category = await Category.findByPk(id as any);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      const slug = slugify(name, { lower: true });

      await category.update({
        name,
        slug,
      });

      return res.json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar categoria" });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const category = await Category.findByPk(id as any);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.destroy();

      return res.json({ message: "Categoria removida" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar categoria" });
    }
  }
}

export default new CategoryController();