import Test from "../models/Test.js";

export const getTests = async (req, res) => {
  try {
    const tests = await Test.find();
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createTest = async (req, res) => {
  try {
    const newTest = new Test({ name: req.body.name });
    await newTest.save();
    res.status(201).json(newTest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};