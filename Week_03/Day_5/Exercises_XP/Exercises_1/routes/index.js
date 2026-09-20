import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Hello from routes!");

});
router.get("/about", (req, res) => {
    res.send("About Us page");
});

export default router;