import { useState, useEffect } from "react";

export default function useForm(initial, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => setErrors(validate(values) || {}), [values]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  return { values, setValues, errors, handleChange };
}
