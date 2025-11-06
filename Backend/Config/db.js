import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://kumarmishrasaurbh_db_user:Quizapp123@cluster0.bh3loz8.mongodb.net/QuizGuru"
    )
    .then(() => {
      console.log("onconnected we are");
    });
};
