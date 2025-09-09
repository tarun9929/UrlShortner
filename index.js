import express from "express";
import { nanoid } from "nanoid";

const app = express();
const PORT = 5000;
const list = [
  {
    id: "123",
    url: "https://google.com",
    shortenUrl: `http://localhost:5000/123`,
  },
];

app.use(express.static("public"));
app.use(express.urlencoded());

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { list: list });
});

app.post("/api/short", (req, res) => {
  const { url } = req.body;

  if (!url) return res.redirect("/");

  const id = nanoid(4);

  list.push({
    id: id,
    url: url,
    shortenUrl: `http://localhost:${PORT}/${id}`,
  });

  console.log(list);

  res.redirect("/");
});

app.get("/:id", (req, res) => {
  const urlElement = list.find((element) => {
    return element.id === req.params.id;
  });

  if (!urlElement) return res.redirect("/");

  res.redirect(urlElement.url);
});

app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
