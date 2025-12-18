import * as zod from "zod";

export const CreateStudentValidationSchemaWithZod = zod.object({
  name: zod.string("Field Name is Required"),
  age: zod.number("Field Age is Required").min(10).max(50),
  isActive: zod
    .boolean("Field Is Active must be either true or false")
    .default(false),
});

export type ValidationSchemaWithZodType = zod.infer<
  typeof CreateStudentValidationSchemaWithZod
>;
