# Rate my Store   [![Live Demo](https://img.shields.io/badge/View_App-000?style=for-the-badge&logo=vercel&logoColor=white)](https://edviron-frontend-7rel.vercel.app/)




RateMyStore is a full-stack web application designed to allow users to rate and review stores easily. The platform provides a simple and interactive way for customers to share feedback on stores while giving store owners insights into their performance. Admins can manage stores and users, ensuring the platform maintains quality and reliability.

## Tech Stack

**Client:** React, Redux, TailwindCSS

**Server:** Node, Express,MYSQL
## Installation

### 🚀 Project Setup

### Prerequisites
- Node.js
- npm 
- MySQL
- React

### Install my-project with npm
#### Frontend
  - cd edupay
  - npm i
  - npm run dev

#### Backend
  - npm run dev
  - 
## Environment Variables

To run this project, you will need to add the following environment variables to your .env file
```
`DB_HOST`
`DB_NAME`
`DB_USER`
`DB_PASSWORD`
`JWT_SECRET`
```

## Screeshorts

### SignUp
<img width="1299" height="794" alt="Screenshot 2025-09-29 114047" src="https://github.com/user-attachments/assets/8f73d08b-7c9d-4f83-b0f3-c6039847c6d7" />


### Login
<img width="1458" height="819" alt="Screenshot 2025-09-29 114033" src="https://github.com/user-attachments/assets/32628d97-aa8f-483b-8989-8cb528317fbb" />


### DashBoard for Admin
<img width="1871" height="799" alt="Screenshot 2025-09-29 114316" src="https://github.com/user-attachments/assets/e570ec01-505d-4a21-be53-2a7a139c02f1" />
<img width="1591" height="857" alt="Screenshot 2025-09-29 114333" src="https://github.com/user-attachments/assets/fdcc1cc1-3b38-45ec-8dd5-d327f34359a6" />

### AddUser 
<img width="1761" height="831" alt="Screenshot 2025-09-29 114346" src="https://github.com/user-attachments/assets/39d21cd3-bcf8-4a5b-b8c1-39047f4bbe18" />
### Add store
<img width="1790" height="812" alt="Screenshot 2025-09-29 114359" src="https://github.com/user-attachments/assets/8676aeb9-33fb-42ce-b4e6-9dab12c6fc44" />

### UpdatePassword
<img width="1755" height="557" alt="Screenshot 2025-09-29 114408" src="https://github.com/user-attachments/assets/342b76b9-009a-4871-a45f-38d143cb1b2a" />

### DashBoard for store owner
<img width="1773" height="858" alt="Screenshot 2025-09-29 114454" src="https://github.com/user-attachments/assets/a0c1387b-105c-4934-b2a2-099105e451a1" />
### DashBoard for normal user
<img width="1795" height="803" alt="Screenshot 2025-09-29 114537" src="https://github.com/user-attachments/assets/c368a079-a9ea-483c-90d0-fb173ac07f08" />


## Functionalties

### Login
```
- The Login page provides secure authentication for users

- Uses JWT tokens for authentication and session management.

- Validates credentials and redirects users to the correct dashboard based on their role.
-  This ensures only authorized users can access the platform and gives each role a personalized experience.
```
### CreatePayment
```
- The Create Payment page allows admins to initiate fee payment requests for students.

- Admin selects the student info, enters payment details, and sends a request.

- The system generates a payment link and records the transaction.
- This makes it easy for schools to collect fees digitally instead of handling manual payments.
```
### CheckStatus.jsx
```
- The Check Status page lets users track the status of payment requests.

- Shows whether a payment is Pending, Successful, or Failed.

- Provides transaction details for transparency.
- Parents and admins can quickly verify payment progress without confusion or delays.
```
### Dashboard.jsx

- The Dashboard acts as the control center for trustees

``` 
   Total transactions

   Successful, pending, failed payments

   Total collected amount 
```
- Provides a quick overview of financial performance.
- This helps schools monitor revenue and payment health at a glance.

### SchoolTransactions.jsx
```
- The School Transactions page lists all transactions for a specific school.

- Supports search and filtering by student, date, or payment status.

- Allows admins/trustees to drill down into transaction history for each school.
- Ensures clear tracking of fees collected per institution, making audits and reports easy.
```

## Scope and Extension

- While Paysphere already covers core payment and school management features, there is plenty of room to scale and enhance the platform in the future:

### Multi-Currency & International Payments
```
- Expand beyond INR and enable payments in multiple currencies - - - (USD, EUR, etc.), along with real-time conversion. 
This would make the platform usable for international schools.
```
### Notifications & Reminders
```
- Integrate email, SMS, or push notifications to remind parents about pending payments and confirm successful transactions, improving communication and reducing defaults.
```
### Advanced Analytics Dashboard
```
-Introduce a visual analytics dashboard with charts and graphs that highlight fee collection trends, payment delays, and school-wise performance insights.
```
### Role-based Dashboards

```
- Enhance role management with separate dashboards for trustees, school admins, and parents/students, ensuring tailored access to only relevant data and actions.
```
