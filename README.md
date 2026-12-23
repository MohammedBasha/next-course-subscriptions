# Ultimate Stripe Payments Course – Subscriptions, One-Time Payments, Emails & More

A full-stack payment integration application built with **Next.js**, **Stripe**, and **Convex**, demonstrating how to implement secure online payments, subscription management, one-time purchases, and transactional emails.

The project explores a complete payment workflow, from handling checkout sessions and processing payments to managing subscriptions and sending automated email notifications.

## 🚀 Features

- **Stripe Integration:** Secure payment processing using Stripe.
- **Subscription Payments:** Support for recurring payments and subscription-based plans.
- **One-Time Payments:** Accept one-time purchases through Stripe Checkout.
- **User Authentication:** Secure authentication and user management with Clerk.
- **Database Management:** Store and manage application data using Convex.
- **Transactional Emails:** Send automated emails using Resend.
- **Email Templates:** Build responsive email templates with React Email.
- **Webhook Integration:** Handle Stripe and Clerk webhook events using Svix.
- **Rate Limiting:** Protect application endpoints using Upstash Redis and Rate Limit.
- **Dark & Light Mode:** Theme switching with Next Themes.
- **Notifications:** Display interactive notifications using Sonner.
- **Responsive UI:** Modern, responsive interface styled with Tailwind CSS.

## 🛠️ Tech Stack

### Frontend

- **Next.js** – React framework for full-stack web development.
- **React** – Component-based user interface development.
- **TypeScript** – Type-safe application development.
- **Tailwind CSS** – Utility-first CSS framework.
- **Radix UI** – Accessible UI primitives and components.
- **Lucide React** – Icon library.
- **Next Themes** – Dark and light theme management.
- **Sonner** – Toast notifications.

### Backend & Database

- **Convex** – Backend platform and real-time database.
- **Clerk** – Authentication and user management.
- **Upstash Redis** – Serverless Redis database.
- **Upstash Rate Limit** – API rate limiting and request protection.

### Payments & Emails

- **Stripe** – Payment processing, subscriptions, and one-time payments.
- **Resend** – Transactional email delivery.
- **React Email** – Building email templates with React.
- **Svix** – Webhook management and event delivery.

### Development Tools

- **ESLint** – Code quality and linting.
- **PostCSS** – CSS processing.
- **Class Variance Authority (CVA)** – Managing component variants.
- **clsx & tailwind-merge** – Conditional class names and Tailwind class merging.

## ⚙️ Getting Started

### Prerequisites

Before running the project, make sure you have:

- Node.js installed.
- A Stripe account.
- A Clerk account.
- A Convex account.
- An Upstash account.
- A Resend account.

### Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/MohammedBasha/YOUR-REPOSITORY.git
    ```

2. Navigate to the project directory:

    ```bash
    cd YOUR-PROJECT-DIRECTORY
    ```

3. Install dependencies:

    ```bash
    npm install
    ```

4. Configure your environment variables by creating a `.env.local` file in the root directory.

5. Start the development server:

    ```bash
    npm run dev
    ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Environment Variables

Configure the following environment variables according to your service credentials and project configuration:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Convex
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# Resend
RESEND_API_KEY=

# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

**Note:** The environment variable names above are common examples. Verify them against the actual environment variable references in your project before running the application.

## 💳 Payment Processing

The application demonstrates two main payment models:

- **Recurring Payments:** Customers can subscribe to plans and manage recurring payments.
- **One-Time Payments:** Customers can make individual purchases without subscribing.

Stripe handles the payment infrastructure, while webhooks help synchronize payment events with the application's backend.

## 📧 Email Notifications

The project uses Resend and React Email to build and deliver transactional emails, providing a structured approach to email communication throughout the payment workflow.

## 📌 Project Purpose

This project was developed as a practical full-stack learning experience to explore payment gateway integration and the architecture behind subscription-based applications.

It covers important concepts such as authentication, database operations, payment processing, webhook handling, rate limiting, and transactional email delivery.

## 👨‍💻 Author

**Mohammed Basha**

- [LinkedIn](https://www.linkedin.com/in/mohammed-basha/)
- [GitHub](https://github.com/MohammedBasha)
- [Portfolio](https://mohammedbasha.github.io/)

---

⭐ If you find this project useful, feel free to explore the repository and give it a star!
