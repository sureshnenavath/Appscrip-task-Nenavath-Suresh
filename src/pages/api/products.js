import { getProducts } from '../../utils/api';

export default function handler(req, res) {
  const products = getProducts();
  res.status(200).json({ products });
}
