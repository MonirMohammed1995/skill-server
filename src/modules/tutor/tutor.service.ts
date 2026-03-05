import { TutorProfile } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createTutor = async(data: Omit<TutorProfile, "id"|"bio"|"subject">)=>{
    const result = await prisma.tutorProfile.create({
        data
    });
    return result;
}
export const tutorService = {
    createTutor
}