import { TutorProfile } from "@prisma/client";
import { prisma } from "../../lib/prisma";

const createTutorProfile = async (
  data: Omit<TutorProfile, "id" | "createdAt" | "userId">,
  userId: string
) => {
  const result = await prisma.tutorProfile.create({
    data: {
      ...data,
      userId: userId, // Mapping profile to the logged-in user
    },
  });

  return result;
};

export const TutorProfileService = {
  createTutorProfile
};