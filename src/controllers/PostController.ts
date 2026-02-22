import { Request, Response } from "express";
import { Post, Category } from "../models";
import slugify from "slugify";

export class PostController {
  static async create(req: Request, res: Response) {
    const { title, summary, content, author, category_id } = req.body;

    console.log(req.body);
    

    const post = await Post.create({
      title,
      slug: slugify(title, { lower: true }),
      summary,
      content,
      author,
      category_id,
      cover: req.file?.filename,
    });

    res.json(post);
  }

  static async list(req: Request, res: Response) {
    const page = Number(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Post.findAndCountAll({
      include: [{ model: Category, as: "category" }],
      order: [["createdAt", "DESC"]],
      limit,
      offset,
    });

    res.json({
      data: rows,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    });
  }

  static async getOne(req: Request, res: Response) {
    const { slug } = req.params;

    const post: any = await Post.findOne({
      where: { slug },
      include: ["category"],
    });

    if (!post) return res.status(404).json({ error: "Not found" });

    await post.increment("views");

    res.json(post);
  }

  static async update(req: Request, res: Response) {
    const { id } = req.params;
    console.log("bateu aqui");
    
    await Post.update(
      { ...req.body, updatedAt: new Date() },
      { where: { id } }
    );

    res.json({ success: true });
  }

  static async delete(req: Request, res: Response) {
    const { id } = req.params;

    await Post.destroy({ where: { id } });

    res.json({ success: true });
  }

  static async mostRead(req: Request, res: Response) {
    const posts = await Post.findAll({
      order: [["views", "DESC"]],
      limit: 5,
    });

    res.json(posts);
  }

  static async related(req: Request, res: Response) {
    const { category_id } = req.query;

    const posts = await Post.findAll({
      where: { category_id },
      limit: 4,
    });

    res.json(posts);
  }
}