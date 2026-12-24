Contact Form

A responsive and accessible contact form built with Next.js, React, TypeScript and Tailwind CSS.

Features

* First name and last name inputs.
* Email validation.
* Query type selection.
* Message textarea.
* Consent checkbox.
* Inline validation error messages.
* Success message after valid submission.
* Accessible labels and ARIA attributes.
* Responsive layout.

Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* ESLint
* Prettier

Getting Started

Clone the repository:

git clone https://github.com/Lordskid/frontend-monitor-contactForm.git

Navigate into the project:

cd frontend-monitor-contactForm

Install dependencies:

npm install

Start the development server:

npm run dev

Visit http://localhost:3000 in your browser.

Technical Decisions

* React useState manages form data, validation errors and submission status.
* TypeScript interfaces define the structure of form data and validation errors.
* Controlled inputs keep form values synchronised with React state.
* Custom validation displays field-specific error messages.
* ARIA attributes improve accessibility for users of assistive technologies.
* Tailwind CSS handles the styling and responsive layout.

Bugs and Fixes

* Fixed React state placement and component structure.
* Resolved TypeScript errors involving form data and validation errors.
* Corrected form submission handling.
* Implemented conditional rendering for validation errors and success feedback.
* Added accessibility attributes to form fields.

Future Improvements

* Add automated tests.
* Improve form reset behaviour after successful submission.
* Explore backend integration after completing JavaScript and frontend fundamentals.

Validation

The project passed the following checks:

* Prettier formatting.
* ESLint.
* TypeScript checks.
* Next.js production build.