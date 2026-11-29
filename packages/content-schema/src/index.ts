import { z } from "zod";
export const lessonSchema=z.object({id:z.string().min(1),slug:z.string().regex(/^[a-z0-9-]+$/),title:z.string().min(1),summary:z.string().optional(),access:z.enum(["free","enrolled"]).default("enrolled"),order:z.number().int().nonnegative(),markdownPath:z.string().optional()});
export const moduleSchema=z.object({id:z.string().min(1),slug:z.string().regex(/^[a-z0-9-]+$/),title:z.string().min(1),order:z.number().int().nonnegative(),lessons:z.array(lessonSchema)});
export const courseSchema=z.object({id:z.string().min(1),slug:z.string().regex(/^[a-z0-9-]+$/),title:z.string().min(1),description:z.string().min(1),status:z.enum(["draft","published"]).default("draft"),modules:z.array(moduleSchema)});
export type Lesson=z.infer<typeof lessonSchema>; export type CourseModule=z.infer<typeof moduleSchema>; export type Course=z.infer<typeof courseSchema>;
