# Client Demo Walkthrough Instructions

Use this script to present all 6 required end-to-end journeys plus the Web Admin Dashboard in under 10 minutes.

---

## Mobile Prototype Walkthrough

### Journey 1: Onboarding -> Personalised Plan -> Home Dashboard
1. Launch the app on the **Welcome Screen** (`VITALFIT AI`).
2. Tap **Personalise My Plan** and step through personal info, fitness goal (e.g., *Half-Marathon Prep* or *Muscle Building*), experience, workout locations, weekly availability, body metrics, dietary preference, and motivation.
3. Observe Step 10 (**Building Your AI Plan**) animate to 100%, displaying custom daily calories, protein targets, and weekly split.
4. Tap **Enter VITALFIT AI Dashboard**.
5. On **Home**, demonstrate tapping **Steps (+500)**, **Water (+0.25L)**, and interactive **Weekly Activity** bars.

### Journey 2: Home -> AI Coach -> Ask Question -> Simulated AI Response
1. Tap the **VITALFIT AI Coach** gradient card on Home (or the **AI Coach** bottom tab).
2. Point out the contextual insight cards strip and the clear *Simulated AI Coach* indicator.
3. Tap or type `"What should I train today?"` -> observe typing animation and contextual recommendation with a direct **Open Recommended Workout** link.
4. Try `"I am feeling tired."` and `"How can I lose 5 kg?"` to show memory-aware adaptation.

### Journey 3: Training -> Select Workout -> Active Session -> Summary
1. Open the **Train** tab, filter categories, or tap **Browse All** (`WorkoutCategories`).
2. Select **Upper Body Power & Hypertrophy** to view progressive overload tips and tap any exercise for its **Form Guide**.
3. Tap **Start Active Workout**.
4. Adjust set weight/reps, check off a set (triggers the live **Rest Timer** countdown), pause/resume the session clock, then tap **Complete Workout**.
5. On **Workout Summary**, rate the workout and tap **Share to Community Feed**.

### Journey 4: Nutrition -> AI Meal Scanner -> Edit -> Save Meal
1. From **Home**, tap **AI Meal Scanner** (or open **Nutrition** -> **AI Meal Scanner**).
2. Switch between **Camera Capture** / **Photo Gallery**, select a sample meal (e.g., *Salmon Avocado Poke Bowl*), and tap **Scan Meal with AI**.
3. Review itemized food recognition & confidence scores, change portion quantity (e.g., `1.5x`), select `Dinner`, and tap **Save Meal to Nutrition History**.
4. Confirm daily calorie ring and macro bars update immediately.

### Journey 5: Community -> Like -> Join Challenge -> Leaderboard
1. Open the **Community** tab.
2. Like an athlete's workout post, expand **Comments**, and post a comment.
3. Switch to **Challenges** and tap **Join Challenge** on an unjoined challenge.
4. Switch to **Leaders** to show weekly points & your rank, then tap an athlete under **Friends** to open their profile and toggle **Follow**.

### Journey 6: Profile -> Membership -> Simulated Purchase & Settings
1. Open the **Profile** tab to inspect PRs, badges, and current/target weights.
2. Tap **Upgrade to VITALFIT Pro**.
3. Optionally test **Simulate Payment Failure State** to show error handling, then tap **Complete Simulated Annual Purchase ($79.99)** to activate **PRO ANNUAL** across the app.
4. Open **Settings** (top-right gear icon) to demonstrate live **Light/Dark Theme** switching, **Reset Demo Data**, and **Account Deletion (Demo)**.

---

## Web Admin Dashboard Walkthrough (`admin-web/`)

1. Open `http://localhost:5173`.
2. Tour **Overview** KPIs (Users, DAU/MAU, MRR/ARR, Estimated Monthly AI Cost) and growth charts.
3. In **User Management**, filter by `Pro Annual` and click **Toggle Plan** on a user.
4. Inspect **AI Usage & Costs** to demonstrate token and vision cost transparency.
5. In **Challenge Management** and **Notification Campaigns**, create a live challenge and dispatch a segmented push campaign.

