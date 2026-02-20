# HostelMate - Smart Hostel Management

Efficiently manage your hostel stay with real-time features for students and wardens.

## How to Test the Application

### 1. Student Experience
- **Signup**: Go to `/signup`, select **Student**, and use an Enrollment ID (e.g., `ST001`).
- **Dashboard**: View your room status and upcoming hostel events.
- **Gate Pass**: Submit a request to leave the hostel. Once approved by a warden, a **QR Code** will appear in your history for gate scanning.
- **AI Assistant**: Ask the Gemini-powered assistant about hostel rules, timings, or facilities.
- **Mess**: Toggle your meal attendance and view transaction history.

### 2. Warden Experience
- **Signup**: Go to `/signup`, select **Warden**, and use an Employee ID (e.g., `WD001`).
- **Dashboard**: Monitor live stats for total residents and mess attendance to reduce food waste.
- **Approvals**: Navigate to **Pass Approvals** to review, approve, or reject student gate pass requests.
- **Oversight**: View complaints and maintenance requests from all students in your hostel.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication (ID-to-Email mapping)
- **AI**: Google Genkit (Gemini 2.5 Flash)
- **UI**: Tailwind CSS + ShadCN UI
