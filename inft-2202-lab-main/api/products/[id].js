import mongoose from "mongoose";
import { connectToDatabase } from "../_lib/db.js";
import Product from "../../src/server/models/Products.js";

function parseUpdateBody(body) {
  const payload = {};

  if (typeof body?.name === "string") {
    payload.name = body.name.trim();
  }

  if (typeof body?.description === "string") {
    payload.description = body.description.trim();
  }

  if (body?.stock !== undefined) {
    const stock = Number(body.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      return null;
    }
    payload.stock = stock;
  }

  if (body?.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price < 0) {
      return null;
    }
    payload.price = price;
  }

  return payload;
}

export default async function handler(req, res) {
  await connectToDatabase();

  const { id } = req.query;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({
      error: {
        message: "Product not found",
      },
    });
    return;
  }

  try {
    if (req.method === "GET") {
      const product = await Product.findById(id);

      if (!product) {
        res.status(404).json({
          error: {
            message: "Product not found",
          },
        });
        return;
      }

      res.status(200).json(product);
      return;
    }

    if (req.method === "PUT") {
      const payload = parseUpdateBody(req.body);

      if (!payload || Object.keys(payload).length === 0) {
        res.status(400).json({
          error: {
            message: "Provide valid product fields to update.",
          },
        });
        return;
      }

      if (payload.name) {
        const existingProduct = await Product.findOne({
          name: payload.name,
          _id: { $ne: id },
        });

        if (existingProduct) {
          res.status(409).json({
            error: {
              message: "Product with this name already exists",
            },
          });
          return;
        }
      }

      const product = await Product.findByIdAndUpdate(id, payload, { new: true });

      if (!product) {
        res.status(404).json({
          error: {
            message: "Product not found",
          },
        });
        return;
      }

      res.status(200).json(product);
      return;
    }

    if (req.method === "DELETE") {
      const product = await Product.findByIdAndDelete(id);

      if (!product) {
        res.status(404).json({
          error: {
            message: "Product not found",
          },
        });
        return;
      }

      res.status(200).json({
        message: "Product deleted successfully",
      });
      return;
    }

    res.setHeader("Allow", "GET, PUT, DELETE");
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
