const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SafeRoute backend listening on port ${PORT}`);
});

