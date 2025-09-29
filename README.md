# Rate my Store  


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
### Admin Dashboard
```
- View the list of all stores and users in the dashboard.

- Add new stores and assign them to store owners.

- Create and manage normal users and store owners.

- Oversee and manage user roles for better access control.

```
### store_owner dashboard
```
- View the list of users who rated or liked your stores.

- See the average rating of each store you own.

- Track customer feedback and reviews in detail.

- Manage and update your store information easily.

```
### normal_user dashboard

``` 
- Browse and view the list of available stores.

- Give ratings and reviews to different stores.

- Update or edit your ratings and reviews anytime.

- Track your submitted ratings and feedback history.   
```

## Scope and Extension

### Review Moderation & Reporting
```
- Add a system for admins to moderate reviews and handle reports from users.  
This ensures quality feedback, prevents spam, and maintains credibility on the platform. 
```
### Loyalty & Rewards System
```
- Integrate email, SMS, or push notifications to remind parents about pending payments and confirm successful transactions, improving communication and reducing defaults.
```
### Role-based Dashboards

```- Extend role management with tailored dashboards for admins, store owners, and normal users.  
Each role would only see relevant data and actions, improving usability and security.  

```
