import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import './UserForm.css';

const UserForm = ({ initialValues, onSubmit, loading }) => {
  const validationSchema = Yup.object().shape({
    username: Yup.string().required('Username is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    role: Yup.string().required('Role is required'),
    phoneNumber: Yup.string()
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className="user-form">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Username</label>
            <Field 
              type="text" 
              name="username" 
              className="form-control" 
            />
            <ErrorMessage name="username" component="div" className="error-message" />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <Field 
              type="email" 
              name="email" 
              className="form-control" 
            />
            <ErrorMessage name="email" component="div" className="error-message" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Password</label>
            <Field 
              type="password" 
              name="password" 
              className="form-control" 
            />
            <ErrorMessage name="password" component="div" className="error-message" />
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <Field 
              as="select" 
              name="role" 
              className="form-control" 
            >
              <option value="">Select a role</option>
              <option value="ADMIN">Admin</option>
              <option value="TRAINER">Trainer</option>
              <option value="STUDENT">Student</option>
            </Field>
            <ErrorMessage name="role" component="div" className="error-message" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <Field 
            type="text" 
            name="phoneNumber" 
            className="form-control" 
          />
          <ErrorMessage name="phoneNumber" component="div" className="error-message" />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save User'}
          </button>
        </div>
      </Form>
    </Formik>
  );
};

export default UserForm;