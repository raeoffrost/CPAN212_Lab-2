const express = require("express");
const fs = require("fs");
const app = express();

// setTimeout to simulate an API Call
app.get("/callback", (req, res) => {
  setTimeout(() => {
    res.json({ id: 1, name: "Abby Friesen (callback)" });
  }, 1000);
});

// setTimeout to simulate an API Call wrapped in a promise
app.get("/promise", (req, res) => {
  new Promise((resolve) => {
    setTimeout(() => resolve({ id: 2, name: "Abby Friesen (promise)" }), 1000);
  })
    .then((data) => res.json(data))
    .catch((err) => res.status(500).send("Error: " + err));
});

// setTimeout to simulate an API Call wrapped in a promise with async/await
app.get("/async", async (req, res) => {
  try {
    const data = await new Promise((resolve) =>
      setTimeout(() => resolve({ id: 3, name: "Abby Friesen (async/await)" }), 1000)
    );
    res.json(data);
  } catch (err) {
    res.status(500).send("Error: " + err);
  }
});

// Read a file using fs.promises with async/await
app.get("/file", async (req, res) => {
  try {
    const data = await fs.promises.readFile("example.txt", "utf8");
    res.send(data);
  } catch (err) {
    res.status(500).send("Error Rendering File");
  }
});

// simulate a sequence of async operations

function simulateDelay(ms, message) {
  return new Promise((resolve) => setTimeout(() => resolve(message), ms));
}

app.get("/chain", async (req, res) => {
  try {
    const login = await simulateDelay(500, "You are now logged in!");
    const fetchData = await simulateDelay(500, "Data fetched successfully!");
    const render = await simulateDelay(500, "Page rendered successfully!");
    res.json({ steps: [login, fetchData, render] });
  } catch (err) {
    res.status(500).send("Chain failed: " + err);
  }
});

// Start server
app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
