import { connectToDatabase } from "../_lib/db.js";
import Product from "../../src/server/models/Products.js";

function parseNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function validateProductBody(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const stock = parseNumber(body?.stock);
  const price = parseNumber(body?.price);

  if (!name || !description || !Number.isInteger(stock) || stock < 0 || !Number.isFinite(price) || price < 0) {
    return null;
  }

  return { name, description, stock, price };
}

export default async function handler(req, res) {
  await connectToDatabase();

  try {
    if (req.method === "GET") {
      const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
      const perPage = Math.max(parseInt(req.query.perPage, 10) || 10, 1);
      const totalRecords = await Product.countDocuments({});
      const totalPages = Math.max(Math.ceil(totalRecords / perPage), 1);
      const records = await Product.find({}, {}, {
        sort: { createdAt: -1 },
        skip: (page - 1) * perPage,
        limit: perPage,
      });

      res.status(200).json({
        pagination: {
          currentPage: page,
          perPage,
          totalPages,
          totalRecords,
        },
        records,
      });
      return;
    }

    if (req.method === "POST") {
      const payload = validateProductBody(req.body);

      if (!payload) {
        res.status(400).json({
          error: {
            message: "Name, description, stock, and price are required.",
          },
        });
        return;
      }

      const existingProduct = await Product.findOne({ name: payload.name });
      if (existingProduct) {
        res.status(409).json({
          error: {
            message: "Product with this name already exists",
          },
        });
        return;
      }

      const product = await Product.create(payload);
      res.status(201).json(product);
      return;
    }

    res.setHeader("Allow", "GET, POST");
    res.status(405).json({
      error: {
        message: "Method not allowed",
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        message: error.message || "Internal Server Error",
      },
    });
  }
}
