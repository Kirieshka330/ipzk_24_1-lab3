import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageLayout from "../components/layout/PageLayout";
import Button from "../components/ui/Button";
import { useSettings } from "../hooks/useSettings";

const Schema = Yup.object({
  size: Yup.number().required(),
  difficulty: Yup.string().required(),
});

export default function StartPage({ onStart }) {
  const { settings, setSettings } = useSettings();

  return (
    <PageLayout title="Налаштування гри">
      <Formik
        initialValues={settings}
        validationSchema={Schema}
        onSubmit={(values) => {
          setSettings(values);
          onStart();
        }}
      >
        <Form>
          <label>
            Розмір поля:
            <Field as="select" name="size">
              <option value={3}>3x3</option>
              <option value={4}>4x4</option>
            </Field>
          </label>

          <label>
            Складність:
            <Field as="select" name="difficulty">
              <option value="easy">Легка</option>
              <option value="normal">Середня</option>
              <option value="hard">Складна</option>
            </Field>
          </label>

          <Button type="submit">Почати гру</Button>
        </Form>
      </Formik>
    </PageLayout>
  );
}