export const validate = (schema) => (req, res, next) => {
  const parsedBody = schema.safeParse(req.body);

  if (!parsedBody.success) {
    return res.status(400).json({
      message: "Incorrect format.",
      errors: parsedBody.error.issues,
    });
  }

  req.validatedData = parsedBody.data;
  next();
};
