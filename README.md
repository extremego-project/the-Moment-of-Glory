# The Moment of Glory — Render-ready website

A responsive static website for **The Moment of Glory**, powered by **Acts of God Global Mission (The Glory Mandate)**.

## Deploy to Render

Render Static Sites deploy from a Git repository; the ZIP itself is not uploaded directly as a published site.

1. Download and extract this ZIP on your computer.
2. Create a new GitHub repository, for example `the-moment-of-glory`.
3. Upload the **contents** of the extracted folder to the repository root. The root must contain `index.html`, `styles.css`, `script.js`, `render.yaml`, and the `assets/` folder.
4. Sign in to Render and choose **New + → Blueprint**.
5. Connect the GitHub repository containing `render.yaml` and follow the prompts. Render reads `render.yaml` and creates the static site.
6. When deployment completes, open the `onrender.com` URL shown in your Render dashboard.

### Alternative: create a Static Site manually

If you prefer not to use the Blueprint:

- Choose **New + → Static Site** and connect the GitHub repository.
- Build Command: `echo "Static website - no build step required"`
- Publish Directory: `.`
- Create the site and wait for deployment.

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── render.yaml
├── README.md
└── assets/
    ├── crowd-worship.jpg
    ├── speaker.jpg
    ├── minister.jpg
    ├── president.jpg
    ├── prayer.jpg
    ├── testimony.jpg
    ├── prayer-ministry.jpg
    └── worship.jpg
```

Keep this structure intact. In particular, do not move `index.html` into a nested folder; Render's publish directory is the project root.

## Website features

- Responsive homepage with the original purple, gold and cream design.
- Hero layout, typography (Cormorant Garamond and DM Sans), animations and navigation.
- Event, ministry, leadership, gallery, scripture, contact and registration sections.
- Gallery filters and keyboard-accessible image lightbox.
- Visitor attendance portrait creator: visitors enter their name and location, upload a full portrait, preview the layout and download a personalised PNG. The downloaded artwork includes: **“I, [name] from [location] will be attending.”** and **“THE MOMENT OF GLORY '26”.**
- Portrait images are processed in the visitor's browser and are not uploaded to this static website.
- Registration opens WhatsApp with the visitor's details prefilled for review and sending.

## Before public launch

- Event date, time and venue remain **To be announced** until confirmed by the ministry.
- Registration currently uses a WhatsApp handoff. It does not save submissions to a database. Add a secure backend/form service if automatic storage is required.
- Confirm that the ministry has permission to publish all photographs.
- Add official social accounts, a confirmed venue/map, and a favicon when those details are available.
- Test the live site on mobile and desktop after deployment.

## Updating the site

Make changes to the files in the GitHub repository and commit/push them. Render will publish the updated static site from the repository according to its deployment settings.
