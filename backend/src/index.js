import express from "express";
import { AppDataSource } from "./data-source.js";
import { Product } from "./entity/Product.js";
import cors from "cors";
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

AppDataSource.initialize()
  .then(async () => {
    const productRepository = AppDataSource.getRepository(Product);
    app.get("/", (req, res) => {
      res.send("Hello World!");
    });
    app.get("/products", async (req, res) => {
      const products = await productRepository.find();
      res.json(products);
    });
    app.get("/product/:id", async (req, res) => {
      const product = await productRepository.findOneBy({ id: parseInt(req.params.id) });
      if (!product) {
        res.status(404).json({ message: "Product not found" });
        return;
      }
      res.json(product);
    });
    app.post("/product", async (req, res) => {
      const product = productRepository.create(req.body);
      const result = await productRepository.save(product);
      res.json(result);
    });
    app.delete("/product/:id", async (req, res) => {
      const result = await productRepository.delete({ id: parseInt(req.params.id) });
      res.json(result);
    });
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  })
  .catch((error) => console.log(error));
