import { TutorProfile } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createTutorProfile = async (
  data: Omit<TutorProfile, "id" | "createdAt">
) => {
  const result = await prisma.tutorProfile.create({
    data
  });

  return result;
};

export const TutorProfileService = {
  createTutorProfile
};