import { useFormik } from "formik";
import { z } from "zod";

const nameSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
});

type NameFormValues = z.infer<typeof nameSchema>;

const validate = (values: NameFormValues) => {
  const result = nameSchema.safeParse(values);
  const errors: Partial<Record<keyof NameFormValues, string>> = {};

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof NameFormValues;
      errors[field] ??= issue.message;
    }
  }

  return errors;
};

export const NameForm = () => {
  const formik = useFormik<NameFormValues>({
    initialValues: { name: "" },
    validate,
    onSubmit: (values) => {
      alert(`Hello, ${values.name}!`);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.name && formik.errors.name && <p>{formik.errors.name}</p>}
      <button type="submit">Submit</button>
    </form>
  );
};
