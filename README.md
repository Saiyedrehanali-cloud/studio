# HostelMate - Smart Hostel Management

Efficiently manage your hostel stay with real-time features for students and wardens.

## 🚀 Firebase Console Setup (Required)

To run this application without errors, you **must** perform the following steps in your [Firebase Console](https://console.firebase.google.com/):

### 1. Enable Authentication
- Go to **Build > Authentication > Get Started**.
- Click the **Sign-in method** tab.
- Click **Add new provider** and select **Email/Password**.
- Enable **Email/Password** (Passwordless sign-in is not required).
- Click **Save**.

### 2. Create Firestore Database
- Go to **Build > Firestore Database > Create database**.
- Select a location near you.
- Start in **Production Mode**.
- The security rules are already provided in the `firestore.rules` file in this project and will be applied automatically.

### 3. AI Features (Optional/Local)
- The AI Assistant uses Google Genkit with Gemini. Ensure your environment has access to the necessary API keys if testing AI flows outside the Studio environment.

---

## 🛠️ How to Test the Application

### 1. Student Experience
- **Signup**: Go to `/signup`, select **Student**, and use an Enrollment ID (e.g., `ST001`).
- **Gate Pass**: Submit a request to leave the hostel. Once approved by a warden, a **QR Code** will appear in your history.
- **AI Assistant**: Ask questions like *"What are the mess timings?"*.
- **Mess**: Toggle your meal attendance to help reduce food waste.

### 2. Warden Experience
- **Signup**: Go to `/signup`, select **Warden**, and use an Employee ID (e.g., `WD001`).
- **Pass Approvals**: Navigate to **Pass Approvals** to review student requests. Approving a request generates the student's QR code instantly.
- **Live Stats**: Monitor resident count and mess attendance from the dashboard.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication (ID-to-Email mapping)
- **AI**: Google Genkit (Gemini 2.5 Flash)
- **UI**: Tailwind CSS + ShadCN UI
