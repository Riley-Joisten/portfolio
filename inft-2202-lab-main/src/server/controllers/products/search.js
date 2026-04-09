// search.js
import Product from '../../models/Products.js';

const search = {
  handle: async (req, res, next) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const perPage = parseInt(req.query.perPage) || 10;

      const where = {};
      const fields = {};
      const options = {};

      const totalDocuments = await Product.countDocuments(where);
      const totalPages = Math.ceil(totalDocuments / perPage);

      const pagination = {
        currentPage: page,
        perPage: perPage,
        totalPages: totalPages,
        totalRecords: totalDocuments
      };

      options.sort = { createdAt: -1 };
      options.skip = (page - 1) * perPage;
      options.limit = perPage;

      const records = await Product.find(where, fields, options);

      res.json({
        pagination,
        records
      });
    } catch (error) {
      next(error);
    }
  }
};

export default search;