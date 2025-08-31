# Nuxt 3 Assignment: Job Board App

Thank you for taking the time to complete this take-home test. This test will help us understand your practical Nuxt 3 skills, code organization, and ability to build real-world features.

---

## 📌 Project Overview

Build a **Job Board App** using **Nuxt 3** where users can browse, filter, sort, and view job listings using **SSR** and **Composition API**.

---

## 🛠 Requirements

### Framework and Tools
- **Nuxt 3**
- **Vuetify or Element Plus** (your choice)
- **Pinia** for state management
- **i18n** (English + one additional language)
- **SSR** with `useFetch`
- **Composition API**

---

### Core Features

✅ **List Jobs** on the homepage  (Do not use data table, You can use cards)
✅ **Filter** jobs by **location** and **company**  
✅ **Sort** jobs by **title** (A-Z, Z-A) and **date posted**  
✅ **Pagination** (e.g., 5–10 jobs per page)  
✅ **View Job Details** on `/jobs/[id]` using **dynamic routing**  
✅ **Use a Mock API** (Nuxt server routes) for job data  
✅ **Responsive UI** with Vuetify or Element Plus components  
✅ **Basic i18n support** for labels, buttons, and page titles

---

## 🚀 Stretch Goals (Optional)

- Add **search functionality** with debounce
- Add **light/dark mode toggle**
- Add **unit/component test** using Vitest for one component
- Use Nuxt Image or lazy loading for company logos

---

## 📂 Project Structure

Suggested structure:
/components
/pages
/composables
/store
/plugins
/locales
/public


---

## ⚡ Mock API

You can use:
- **Nuxt server route** (`/api/jobs`) to serve mock job data, Sample data is attached

Include **20–30 job records** with:
- `id`
- `title`
- `company`
- `location`
- `description`
- `datePosted`

---

## 💡 What We Are Looking For

✅ Clear, readable, and organized code  
✅ Use of **SSR with `useFetch`**  
✅ Practical **Composition API** usage (`setup`, `ref`, `computed`, `watch`)  
✅ Clean state management with **Pinia**  
✅ Responsive, accessible UI  
✅ Basic **i18n implementation**  
✅ Thoughtful component and file organization  
✅ Ability to manage data fetching, pagination, filtering, and sorting  
✅ Consistency in your coding style

---

## 🕒 Time Expectation

This test should take **2–4 hours** to complete. Please do not spend more time than necessary.

---

## 📝 Submission Instructions

1. **Push your project to a GitHub (or GitLab) repo**.
2. Ensure the project runs with:
    ```bash
    pnpm install
    pnpm dev
    ```
    or
    ```bash
    npm install
    npm run dev
    ```
3. Share the repository link with us.

---

## 🙏 Thank You

We appreciate the effort and time you put into this test. We're excited to see your approach and clean Nuxt 3 implementation.

If you have any questions during the test, feel free to note them in your submission or reach out.

---

Happy coding!
