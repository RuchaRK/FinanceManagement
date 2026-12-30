import {
  transferSchema,
  type TransferSchemas,
} from "@/features/transferSchema";
import { useFormik } from "formik";

const validate = (values: TransferSchemas) => {
  const result = transferSchema.safeParse(values);
  const errors: Partial<Record<keyof TransferSchemas, string>> = {};
  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof TransferSchemas;
      errors[field] ??= issue.message;
    }
  }

  return errors;
};

export const Transfer = () => {
  const formik = useFormik<TransferSchemas>({
    initialValues: { recipient: "", account: "", amount: 0, note: "" },
    validate,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="recipient">Recipient</label>
        <input
          id="recipient"
          name="recipient"
          value={formik.values.recipient}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.recipient && formik.errors.recipient && (
          <p>{formik.errors.recipient}</p>
        )}
        <label htmlFor="account">Account</label>
        <input
          id="account"
          name="account"
          value={formik.values.account}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.account && formik.errors.account && (
          <p>{formik.errors.account}</p>
        )}
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          name="amount"
          type="number"
          value={formik.values.amount}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.amount && formik.errors.amount && (
          <p>{formik.errors.amount}</p>
        )}
        <label htmlFor="note">Note</label>
        <input
          id="note"
          name="note"
          value={formik.values.note}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.note && formik.errors.note && (
          <p>{formik.errors.note}</p>
        )}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
