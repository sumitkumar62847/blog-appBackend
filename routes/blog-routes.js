const express = require("express")
const blogRouter = express.Router();
const { getAllBlogs , addBlog ,deleteBlog , getByUserId} = require("../controller/blog-controller");

blogRouter.get("/",getAllBlogs);
blogRouter.post('/add', addBlog);
blogRouter.delete("/:id",deleteBlog);
blogRouter.get("/user/:id",getByUserId)
module.exports = blogRouter;