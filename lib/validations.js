import * as yup from "yup";

export const reservationSchema = yup.object().shape({
  name: yup.string().required("Le nom est requis"),
  email: yup.string().email("Email invalide").required("Email requis"),
  date: yup.date().required("Veuillez choisir une date")
});
