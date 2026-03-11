# Contact Directory Dashboard

A simple Contact Directory Dashboard built with Next.js App Router.
This project demonstrates CRUD operations, modern data fetching using TanStack Query, and a clean UI built with Tailwind CSS and shadcn/ui.

The application fetches user data from the JSONPlaceholder API and allows users to create, edit, and delete contacts within the UI.

---

## Live Features

* View contacts in a responsive table
* Create a new contact using a modal form
* Edit an existing contact
* Delete a contact
* Loading skeleton while fetching data
* Error handling for API requests
* Toast notifications for user actions
* Responsive design for mobile, tablet, and desktop

Note: JSONPlaceholder is a mock API, so changes will not persist on the server. The UI updates locally to simulate successful CRUD operations.

---

## Tech Stack

* Next.js (App Router)
* Tailwind CSS
* shadcn/ui
* TanStack Query v5
* Axios
* JSONPlaceholder API

---

## API Used

Base URL:

https://jsonplaceholder.typicode.com

Endpoint used:

/users

Example response:

{
"id": 1,
"name": "Leanne Graham",
"email": "[leanne@gmail.com](mailto:leanne@gmail.com)",
"phone": "1-770-736-8031"
}

---

## Project Structure

src

app
├ layout.js
└ page.js

components
├ contact-table.jsx
├ create-contact-dialog.jsx
└ edit-contact-dialog.jsx

hooks
└ useContacts.js

lib
└ axios.js

providers
└ query-provider.jsx

### Folder Explanation

app
Contains the main Next.js App Router files including the root layout and main page.

components
Reusable UI components including the contacts table and dialog forms.

hooks
Custom React hooks used for managing API logic with TanStack Query.

lib
Utility files such as the Axios instance configuration.

providers
Global providers used in the application such as the TanStack Query provider.

---



## UI Design

The UI uses shadcn/ui components combined with Tailwind CSS utilities.

Components used:

* Table
* Button
* Input
* Dialog
* Toast
* Skeleton

Color Theme:

Deep Charcoal background with Electric Blue accent colors for buttons and actions.

---

## Loading and Error Handling

Loading State
Skeleton loaders are displayed while fetching contact data.

Error State
If the API request fails, a simple error message is shown to the user.

---

## Getting Started

Clone the repository

git clone https://github.com/yourusername/contact-directory-dashboard.git

Navigate to the project folder

cd contact-directory-dashboard

Install dependencies

npm install

Run the development server

npm run dev

Open the application




## Thought Process

The goal of this project was to demonstrate clean architecture and modern frontend practices.

Key decisions:

* Use the Next.js App Router for clear separation between server and client components.
* Centralize API logic using a custom hook with TanStack Query.
* Use shadcn/ui for consistent UI components.
* Keep the folder structure simple and scalable.
* Separate data fetching from presentation components to improve maintainability.


