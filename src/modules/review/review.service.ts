import { Review } from "@prisma/client";
import { prisma } from "../../lib/prisma";

// id, createdAt, userId bad diye baki data neya hocche
const createReview = async (
  data: Omit<Review, "id" | "createdAt" | "userId">,
  userId: string
) => {
  const result = await prisma.review.create({
    data: {
      ...data,
      userId: userId, // Reviewer-er ID ekhane set kora holo
    },
  });
  return result;
};

export const reviewService = {
  createReview,
};