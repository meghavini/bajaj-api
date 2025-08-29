const express = require("express");
const serverless = require("serverless-http");

const app = express();
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ operation_code: 1 });
});

// /bfhl POST route
app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];

    let sum = 0;
    let concat = "";

    data.forEach((item) => {
      if (!isNaN(item)) {
        const num = parseInt(item);
        if (num % 2 === 0) even_numbers.push(item.toString());
        else odd_numbers.push(item.toString());
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        concat += item;
      } else {
        special_characters.push(item);
      }
    });

    let reversed = concat.split("").reverse();
    let altCaps = reversed
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id: "meghavini_sarayavalasa_03032005",
      email: "meghavini.s2022@vitstudent.ac.in",
      roll_number: "22BCI0188",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string: altCaps,
    });
  } catch (error) {
    res.status(500).json({ is_success: false, error: error.message });
  }
});

// IMPORTANT: wrap app for vercel
module.exports = app;
module.exports.handler = serverless(app);