export function validateProduct(req, res, next) {
  const { title, description, price, rating, category, brand } = req.body;

  if (!title || !description || !price || !rating || !category || !brand) {
    return res.status(400).json({ msg: "Please fill all required fields" });
  }

  if (price <= 0) {
    return res.status(400).json({ msg: "Price must be greater than 0" });
  }

  if (rating < 0 || rating > 5) {
    return res.status(400).json({ msg: "Rating must be between 0 and 5" });
  }

  next();
}
