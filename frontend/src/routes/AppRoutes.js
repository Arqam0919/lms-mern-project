import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Courses from '../pages/Courses';
import CourseDetail from '../pages/CourseDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import MyCourses from '../pages/MyCourses';
import Profile from '../pages/Profile';
import CreateCourse from '../pages/CreateCourse';
import ManageCourses from '../pages/ManageCourses';
import EditCourse from '../pages/EditCourse';
import UploadLesson from '../pages/UploadLesson';
import ManageUsers from '../pages/ManageUsers';
import Analytics from '../pages/Analytics';
import ProtectedRoute from '../components/ProtectedRoute';
import RoleRoute from '../components/RoleRoute';

const AppRoutes = () => (
  <Routes>
    {/* Public routes */}
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/courses/:id" element={<CourseDetail />} />

    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Protected Dashboard */}
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }
    />

    {/* Student-specific pages */}
    <Route
      path="/dashboard/my-courses"
      element={
        <RoleRoute allowedRoles={['student']}>
          <MyCourses />
        </RoleRoute>
      }
    />
    <Route
      path="/dashboard/profile"
      element={
        <RoleRoute allowedRoles={['student']}>
          <Profile />
        </RoleRoute>
      }
    />

    {/* Instructor & Admin pages */}
    <Route
      path="/dashboard/create-course"
      element={
        <RoleRoute allowedRoles={['instructor', 'admin']}>
          <CreateCourse />
        </RoleRoute>
      }
    />
    <Route
      path="/dashboard/manage-courses"
      element={
        <RoleRoute allowedRoles={['instructor', 'admin']}>
          <ManageCourses />
        </RoleRoute>
      }
    />
    <Route
      path="/dashboard/edit-course/:id"
      element={
        <RoleRoute allowedRoles={['instructor', 'admin']}>
          <EditCourse />
        </RoleRoute>
      }
    />
    <Route
      path="/dashboard/upload-lesson/:id"
      element={
        <RoleRoute allowedRoles={['instructor', 'admin']}>
          <UploadLesson />
        </RoleRoute>
      }
    />

    {/* Admin-only pages */}
    <Route
      path="/dashboard/manage-users"
      element={
        <RoleRoute allowedRoles={['admin']}>
          <ManageUsers />
        </RoleRoute>
      }
    />
    <Route
      path="/dashboard/analytics"
      element={
        <RoleRoute allowedRoles={['admin']}>
          <Analytics />
        </RoleRoute>
      }
    />

    {/* Catch-all */}
    <Route path="*" element={<Home />} />
  </Routes>
);

export default AppRoutes;
