export default function handler(req, res) {
  if (req.method === "POST") {
    try {
      const data = req.body.data || [];

      const numbers = data.filter(x => !isNaN(x));
      const alphabets = data.filter(x => /^[a-zA-Z]+$/.test(x));
      const specialChars = data.filter(x => !/^[a-zA-Z0-9]+$/.test(x));

      const even = numbers.filter(n => parseInt(n) % 2 === 0).map(String);
      const odd = numbers.filter(n => parseInt(n) % 2 !== 0).map(String);
      const sum = numbers.reduce((acc, n) => acc + parseInt(n), 0).toString();

      const concatString = alphabets
        .join("")
        .split("")
        .reverse()
        .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
        .join("");

      res.status(200).json({
        is_success: true,
        user_id: "meghavini_sarayavalasa_03032005", // replace with your full_name_ddmmyyyy
        email: "meghavini.s2022@vitstudent.ac.in",
        roll_number: "22BCI0188",
        odd_numbers: odd,
        even_numbers: even,
        alphabets: alphabets.map(a => a.toUpperCase()),
        special_characters: specialChars,
        sum: sum,
        concat_string: concatString
      });
    } catch (err) {
      res.status(500).json({ is_success: false, message: err.message });
    }
  } else {
    res.status(405).json({ is_success: false, message: "Only POST allowed" });
  }
}
