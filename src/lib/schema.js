import { z } from "zod";

const phoneRegex = /^[0-9+\-()\s]{7,20}$/;

export const MemberSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .min(10, "Phone is required")
    .regex(phoneRegex, "Invalid phone"),
});

export const registrationSchema = z.object({
  teamName: z.string().min(1, "Team name is required"),
  leaderName: z.string().min(1, "Leader name is required"),
  leaderEmail: z.string().email("Enter a valid email"),
  leaderPhone: z
    .string()
    .min(7, "Phone required")
    .regex(phoneRegex, "Invalid phone"),
  college: z.string().min(1, "College is required"),
  members: z
    .array(MemberSchema)
    .min(4, "At least 4 members")
    .max(5, "Max 5 members"),
  psNo: z.string().min(1, "Project title required"),
  github: z.string().optional().nullable().or(z.literal("")),
  linkedin: z.string().optional().nullable().or(z.literal("")),
  paymentScreenshot: z.any().optional(),
});
