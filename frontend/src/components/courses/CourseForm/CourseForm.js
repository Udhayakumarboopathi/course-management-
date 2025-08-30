import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import './CourseForm.css';

const CourseForm = ({ initialValues, onSubmit, loading }) => {
  const validationSchema = Yup.object().shape({
    courseTitle: Yup.string().required('Course title is required'),
    description: Yup.string().required('Description is required'),
    trainerName: Yup.string().required('Trainer name is required'),
    courseDuration: Yup.string().required('Duration is required'),
    price: Yup.number().required('Price is required').positive('Price must be positive'),
    capacity: Yup.number().required('Capacity is required').positive('Capacity must be positive'),
    category: Yup.string().required('Category is required'),
    startDate: Yup.date().required('Start date is required'),
    endDate: Yup.date()
      .required('End date is required')
      .min(Yup.ref('startDate'), 'End date must be after start date')
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue }) => (
        <Form className="course-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Course Title</label>
              <Field 
                type="text" 
                name="courseTitle" 
                className="form-control" 
              />
              <ErrorMessage name="courseTitle" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label className="form-label">Trainer Name</label>
              <Field 
                type="text" 
                name="trainerName" 
                className="form-control" 
              />
              <ErrorMessage name="trainerName" component="div" className="error-message" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <Field 
              as="textarea" 
              name="description" 
              className="form-control" 
              rows="4"
            />
            <ErrorMessage name="description" component="div" className="error-message" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Duration</label>
              <Field 
                type="text" 
                name="courseDuration" 
                className="form-control" 
              />
              <ErrorMessage name="courseDuration" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label className="form-label">Price ($)</label>
              <Field 
                type="number" 
                name="price" 
                className="form-control" 
              />
              <ErrorMessage name="price" component="div" className="error-message" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <Field 
                type="date" 
                name="startDate" 
                className="form-control" 
              />
              <ErrorMessage name="startDate" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label className="form-label">End Date</label>
              <Field 
                type="date" 
                name="endDate" 
                className="form-control" 
              />
              <ErrorMessage name="endDate" component="div" className="error-message" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Capacity</label>
              <Field 
                type="number" 
                name="capacity" 
                className="form-control" 
              />
              <ErrorMessage name="capacity" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <Field 
                as="select" 
                name="category" 
                className="form-control" 
              >
                <option value="">Select a category</option>
                <option value="Programming">Programming</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
                <option value="Marketing">Marketing</option>
              </Field>
              <ErrorMessage name="category" component="div" className="error-message" />
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Course'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CourseForm;