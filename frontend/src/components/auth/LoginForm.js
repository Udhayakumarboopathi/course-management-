import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import './LoginForm.css';

const LoginForm = ({ onSubmit, loading }) => {
  const initialValues = {
    usernameOrEmail: '',
    password: ''
  };

  const validationSchema = Yup.object({
    usernameOrEmail: Yup.string()
      .required('Required'),
    password: Yup.string()
      .min(6, 'Must be at least 6 characters')
      .required('Required')
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className="login-form">
        <div className="form-group">
          <label htmlFor="usernameOrEmail" className="form-label">Username or Email</label>
          <Field
            type="text"
            name="usernameOrEmail"
            id="usernameOrEmail"
            className="form-control"
            placeholder="Enter your username or email"
          />
          <ErrorMessage name="usernameOrEmail" component="div" className="error-message" />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <Field
            type="password"
            name="password"
            id="password"
            className="form-control"
            placeholder="Enter your password"
          />
          <ErrorMessage name="password" component="div" className="error-message" />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </Form>
    </Formik>
  );
};

export default LoginForm;