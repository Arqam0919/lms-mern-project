import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center mb-5">
        <div className="col-lg-6">
          <h1 className="display-5">About ARM. DEV</h1>
          <p className="lead text-muted">
            ARM. DEV is an open-source learning platform built to showcase a full-stack MERN (MongoDB, Express, React,
            Node.js) application with role-based access, course management, and community-driven learning.
          </p>
          <p>
            Whether you're a student exploring new skills or an instructor creating a course, ARM. DEV is designed to be
            easy to extend, style, and deploy in minutes.
          </p>
          <p>
            The platform includes features like secure authentication, course authoring, enrollment workflows, and an admin
            dashboard to manage users and content.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/armdev-logo.svg" alt="ARM.DEV" width={180} className="img-fluid" />
          <p className="text-muted mt-3">A modern UI, built for learning and experimentation.</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Mission</h5>
              <p className="card-text text-muted">
                Empower builders with hands-on courses, real project templates, and a flexible platform that adapts to your
                workflow.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">What you can build</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li>• Course marketplaces</li>
                <li>• Training portals</li>
                <li>• Employee onboarding systems</li>
                <li>• Instructor-led communities</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Built with</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li>• React + Bootstrap</li>
                <li>• Node.js + Express</li>
                <li>• JSON file persistence (simple deploy)</li>
                <li>• JWT authentication & role-based access</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h2>Contact</h2>
        <p>
          For questions or feedback, email <strong>arqammurad365@gmail.com</strong> or open an issue in the project repo.
        </p>
      </div>
    </div>
  );
};

export default About;
