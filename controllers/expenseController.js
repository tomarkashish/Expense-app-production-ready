const sequelize = require("../config/database");
const Expense = require("../models/expense");
const User = require("../models/user");

const { getCategory } = require("../services/geminiService");


exports.addExpense = async (req, res) => {

  const t = await sequelize.transaction();

  try {

    const { amount, description } = req.body;

    // Get AI category
    const category = await getCategory(description);

    // Create expense
    const expense = await Expense.create(
      {
        amount,
        description,
        category
      },
      { transaction: t }
    );

    // Fetch user safely
    const user = await User.findOne();
    console.log("USER FOUND:", user);

    if (!user) {
      throw new Error("User not found");
    }

    // Update total expense
    await user.update(
      {
        totalExpense:
          user.totalExpense + Number(amount)
      },
      { transaction: t }
    );

    await t.commit();

    res.status(201).json({
      message: "Expense added successfully",
      expense
    });

  } catch (err) {

    await t.rollback();

    console.error("ADD EXPENSE ERROR:", err);

    res.status(500).json({
      message: err.message
    });
  }
};



exports.deleteExpense = async (req, res) => {

  const t = await sequelize.transaction();

  try {

    const expenseId = req.params.id;

    const expense = await Expense.findByPk(expenseId);

    if (!expense) {

      await t.rollback();

      return res.status(404).json({
        message: "Expense not found"
      });
    }

    const amount = expense.amount;

    await expense.destroy({ transaction: t });

    // Fetch user safely
    const user = await User.findOne();

    if (!user) {
      throw new Error("User not found");
    }

    await user.update(
      {
        totalExpense:
          user.totalExpense - Number(amount)
      },
      { transaction: t }
    );

    await t.commit();

    res.json({
      message: "Expense deleted successfully"
    });

  } catch (err) {

    await t.rollback();

    console.error("DELETE EXPENSE ERROR:", err);

    res.status(500).json({
      message: err.message
    });
  }
};