1. Project Concept

We are going to build a modern social media platform where users can create, discover, share, and interact with visual content.

The platform will have functionality similar to Instagram, but:

The functionality can be familiar; the experience should feel completely new.

That means we can have:

Profiles
Posts
Likes
Comments
Following
Feed
Explore
Search
Stories
Short videos
Messaging
Notifications

But we should not copy Instagram's layout, navigation, visual style, or interaction patterns.

The goal is to make someone think:

"I understand what this app does immediately, but this doesn't feel like Instagram."

2. Product Goals

We should have three major goals.

Goal 1 — Familiar functionality

Users shouldn't need to learn basic social-media concepts from scratch.

For example:

Create → Post content
Follow → See someone's content
Like → Show appreciation
Comment → Join conversation
Save → Keep content for later
Goal 2 — Completely different experience

This is where our project becomes interesting.

We should experiment with:

Navigation
Feed structure
Content discovery
Profile presentation
Interaction patterns
Gestures
Animations
Content organization
Goal 3 — Scalable architecture

Although we're initially building an MVP, the architecture should allow us to eventually support:

Millions of posts
Large media files
Real-time messaging
Notifications
Recommendation systems
Video
AI moderation
Personalized feeds

We shouldn't over-engineer the first version, but we shouldn't create an architecture that has to be thrown away later.

3. Who is the user?

Before designing anything, we need to decide our initial target audience.

I recommend initially targeting:

Young creators + visual-content consumers.

For example:

Photographers
Designers
Artists
Fashion creators
Food creators
Travelers
Musicians
Students
Lifestyle creators

This gives us an opportunity to make the platform content-first and visually distinctive.

We can expand the audience later.

4. Core User Experience

The basic journey should look something like:

Landing
   ↓
Sign Up / Login
   ↓
Onboarding
   ↓
Choose interests
   ↓
Follow suggested people
   ↓
Home
   ↓
Discover content
   ↓
Interact
   ↓
Create content
   ↓
Build profile

A returning user:

Login
  ↓
Personalized Home
  ↓
Discover
  ↓
Interact
  ↓
Messages / Notifications
  ↓
Create / Share
5. MVP Features

We should not build every Instagram feature immediately.

Our first version should contain the core social loop.

Authentication
Sign up
Login
Logout
Forgot password
Email verification
Profile setup
User Profile
Profile picture
Username
Bio
Followers
Following
Posts
Edit profile
Follow/unfollow
Posts

Users can:

Upload image
Add caption
Add hashtags
Publish
Edit
Delete

Later:

Multiple images
Video
Location
Tagged users
Feed

The feed should support:

Posts
Like
Comment
Save
Share
Follow
Explore

Users should be able to discover:

Trending posts
People
Topics
Hashtags
Search

Search:

People
Posts
Hashtags
Topics
Notifications

Examples:

Someone liked your post
Someone commented
Someone followed you
Someone mentioned you
Basic messaging

Initially:

One-to-one messaging
Text
Image
Read status

We can expand messaging later.

6. Features for V2

Once the MVP works properly:

Stories
Short videos
Multiple-image posts
Advanced search
Hashtag pages
Saved collections
Push notifications
Group messaging
Content recommendations
Creator profiles
Analytics
7. Features for V3

Later we can introduce:

Live streaming
Creator monetization
Subscriptions
AI recommendations
AI content moderation
AI caption generation
Advanced video editing
Communities
Brand collaborations
Advertising

Don't let these features enter the initial development unless we specifically decide otherwise.

8. The Most Important Part — Unique UX

This is where I think we should spend the most time.

We shouldn't start by saying:

"Let's make an Instagram homepage but change the colors."

Instead, we'll ask:

How should people discover content?

Maybe:

Home
├── Following
├── Discover
├── Topics
└── Trending

Or we could create a completely different content browsing model.

How should profiles work?

Instead of:

Avatar
Username
Bio
Followers
Grid

we could create a more immersive creator profile.

How should navigation work?

Instead of simply copying:

Home
Search
Create
Reels
Profile

we can create our own navigation system.

This should be decided during the UX phase, before coding.

9. Design Direction

Before UI design, we need to establish a visual identity.

We need to decide:

Brand personality

For example:

Creative + premium + expressive + modern

Typography

We should select fonts intentionally rather than letting an AI choose random fonts.

Color

We should create a proper palette:

Primary
Secondary
Background
Surface
Text
Muted
Border
Success
Warning
Error
Visual language

We need to decide whether the platform should feel:

Minimal
Editorial
Futuristic
Premium
Playful
Experimental
Cinematic
Organic

I would personally recommend premium + editorial + experimental for this concept because it gives us room to differentiate from Instagram.

10. Technology Architecture

For the first version:

                 FRONTEND
                    │
       React + TypeScript + Vite
                    │
        Tailwind + React Router
                    │
             TanStack Query
                    │
                    ▼
                 API
                    │
             NestJS Backend
                    │
       ┌────────────┼────────────┐
       ▼            ▼            ▼
 PostgreSQL       Redis      WebSocket
       │
       ▼
 Object Storage
       │
       ▼
      CDN
Frontend
React
TypeScript
Vite
Tailwind CSS
React Router
TanStack Query
Zustand where needed
Backend
Node.js
NestJS
REST API initially
WebSockets for real-time features
Database
PostgreSQL
Storage
Cloudflare R2 or AWS S3
Deployment

Initially we can use something simple such as:

Frontend → Vercel / Netlify
Backend → Render / Railway / AWS
Database → Managed PostgreSQL
Storage → R2 / S3

Later we can move toward more scalable infrastructure.

11. Core Database Model

We should design the database before implementing major features.

At minimum:

User
Profile
Post
PostMedia
Comment
Like
Follow
Bookmark
Notification
Conversation
Message
Hashtag
PostHashtag
Report

Relationships:

User
 │
 ├── Profile
 ├── Posts
 ├── Comments
 ├── Likes
 ├── Followers
 ├── Following
 ├── Bookmarks
 ├── Notifications
 └── Messages

This will become the foundation of the backend.

12. API Architecture

We'll eventually have APIs such as:

/auth
/users
/profiles
/posts
/comments
/likes
/follows
/bookmarks
/search
/explore
/notifications
/messages
/media

Example:

POST /api/posts
GET  /api/posts/feed
POST /api/posts/:id/like
POST /api/users/:id/follow
GET  /api/users/:id/profile

The exact API design should be finalized before the Frontend Agent starts connecting everything.

13. Media Architecture

Social platforms are heavily dependent on media.

We should not do:

React
 ↓
Backend
 ↓
PostgreSQL
 ↓
Images

Instead:

React
 ↓
Upload
 ↓
Object Storage
 ↓
Image/Video Processing
 ↓
CDN
 ↓
Users

PostgreSQL only stores metadata such as:

post_id
user_id
media_url
media_type
width
height
created_at
14. Multi-Agent Development Process

This is where your Antigravity setup becomes useful.

We shouldn't let 14 agents work randomly.

The process should be:

                PROJECT
                   │
                   ▼
        PROJECT / STRATEGY
                   │
                   ▼
               RESEARCH
                   │
                   ▼
             UX ARCHITECT
                   │
                   ▼
              UI DESIGN
                   │
          ┌────────┴────────┐
          ▼                 ▼
   DESIGN SYSTEM       CONTENT/VISUAL
          │                 │
          └────────┬────────┘
                   ▼
              MOTION
                   │
             RESPONSIVE
                   │
           ACCESSIBILITY
                   │
                   ▼
             FRONTEND
                   │
                   ▼
                 QA
                   │
                   ▼
             OPTIMIZATION
                   │
                   ▼
         CREATIVE DIRECTOR
                   │
                   ▼
             FINAL PRODUCT

The Creative Director / Orchestrator should maintain the overall direction.

15. Single Source of Truth

This is extremely important for your multi-agent setup.

We should maintain something like:

/project
│
├── PROJECT_SPEC.md
├── PRODUCT_STRATEGY.md
├── RESEARCH.md
├── UX_SPEC.md
├── UI_SPEC.md
├── DESIGN_SYSTEM.md
├── CONTENT_GUIDELINES.md
├── ASSET_GUIDELINES.md
├── MOTION_GUIDELINES.md
├── RESPONSIVE_GUIDELINES.md
├── ACCESSIBILITY.md
├── TECHNICAL_ARCHITECTURE.md
├── API_SPEC.md
├── DATABASE_SCHEMA.md
└── QA_CHECKLIST.md

Every agent should read the relevant documents before making decisions.

This prevents:

Agent A chooses one navigation → Agent B changes it → Agent C codes something else.

16. Development Stages

I would divide the entire project into 8 stages.

Stage 1 — Product Definition

Decide:

What are we building?
Who is it for?
Why would someone use it?
What makes it different?
Stage 2 — Research

Study:

Competitors
User behavior
Existing patterns
Opportunities
Stage 3 — UX

Create:

Sitemap
User flows
Navigation
Wireframes
Screen architecture
Stage 4 — UI

Create:

Visual identity
Design system
High-fidelity screens
Components
Responsive layouts
Stage 5 — Technical Architecture

Define:

React architecture
Backend architecture
Database
APIs
Authentication
Storage
Media
Stage 6 — Development

Build the MVP:

Auth
 ↓
Profile
 ↓
Posts
 ↓
Feed
 ↓
Likes
 ↓
Comments
 ↓
Follow
 ↓
Explore
 ↓
Search
 ↓
Notifications
 ↓
Messaging
Stage 7 — QA

Test:

Desktop
Mobile
Tablet
Different screen sizes
User flows
Accessibility
API errors
Upload failures
Slow networks
Stage 8 — Optimization & Launch

Then focus on:

Performance
Image optimization
Caching
API optimization
Security
SEO for public pages
Deployment
Monitoring
17. What we should NOT do

There are a few things I strongly recommend avoiding.

❌ Don't tell Antigravity:

"Build an Instagram clone."

That will likely produce an Instagram-looking interface.

Instead:

"Build a social platform with familiar social functionality but an original interaction model and visual identity."

❌ Don't build everything at once

Don't start with:

"Build the complete social media platform."

Break it into stages.

❌ Don't let agents freely redesign things

Once we approve:

Navigation
Typography
Colors
Components
UX flows

those become locked unless the Creative Director approves a change.

❌ Don't start coding before UX

The order should be:

Strategy → Research → UX → UI → Architecture → Code

not:

Code → discover requirements → redesign → rewrite everything.

18. The final product vision

At the end, we're aiming for something like:

                  OUR SOCIAL PLATFORM
                           │
       ┌───────────────────┼───────────────────┐
       │                   │                   │
    DISCOVER             CREATE             CONNECT
       │                   │                   │
       ▼                   ▼                   ▼
    Explore              Posts              Follow
    Search               Video              Messages
    Topics               Stories            Comments
    Trending             Media              Likes
       │                   │                   │
       └───────────────────┼───────────────────┘
                           ▼
                    PERSONALIZED
                       EXPERIENCE

The functionality is familiar, but the way users experience it is ours.

What I recommend we do next

Before assigning your 14 agents, we should establish one master project specification containing:

Project name/working name
Product vision
Target audience
Core features
MVP features
Future features
UX philosophy
Visual direction
Navigation concept
Tech stack
Database architecture
API architecture
Media architecture
Multi-agent workflow
Project rules
What we explicitly want to avoid

Once this master specification is fixed, then we assign your 14 agents one by one. That will give Antigravity a much better chance of producing one coherent product instead of 14 different interpretations of the same idea.