<h1>
  <img
    src="./src/app/favicon.ico"
    width="40"
    height="40"
    alt="MeetKind Logo"
    style="vertical-align: middle;"
  />
  MeetKind | Fair Meetup Planner
</h1>

**A platform that helps groups find a meeting place that's fair, convenient, and kind for everyone.**

MeetKind is a full-stack meetup planning web application built with **Next.js, React, TypeScript, MongoDB, and Mongoose**. Inspired by the idea behind Midway.at, MeetKind helps groups find convenient cafes and restaurants by considering everyone's location, travel distance, and estimated travel time.

Users can enter their own address and multiple friends' addresses, discover nearby venues around a calculated central meeting area, and explore recommendations ranked using group travel metrics and travel-time fairness. Authenticated users can save their plans and revisit them through their account dashboard.

The project explores a practical location-based recommendation problem: **finding a suitable meeting place that balances convenience across multiple participants, rather than optimizing for just one person's location.**

MeetKind also demonstrates how to design and implement a full-stack application while working within the practical constraints of free-tier geocoding, venue discovery, and routing services.

The application is deployed on **Vercel**, providing a live environment for exploring the project and its functionality.

## Screenshots

### Home Page
![MeetKind Home Page](./src/assets/screenshots/home.png)

### Plan Creation
![MeetKind Plan Creation Form](./src/assets/screenshots/plan.png)

### Venue Results
![MeetKind Venue Results](./src/assets/screenshots/result.png)

### Profile & History
![MeetKind Account History](./src/assets/screenshots/profile.png)

### Dark Mode
![MeetKind Account History](./src/assets/screenshots/darkmode.png)

## Inspiration

MeetKind was inspired by [Midway.at](https://midway.at/), a meetup-planning concept centered around finding a convenient place between multiple people's locations.

I wanted to explore how this idea could be implemented as a full-stack application, with additional emphasis on route-based venue ranking, travel-time fairness, authentication, and saved planning history.

MeetKind is an independent implementation of that concept, built with its own application architecture, recommendation logic, and technology stack.

## Project Links

- **Live Demo:** [MeetKind](https://meetkind.vercel.app/)
- **Source Code:** [GitHub Repository](https://github.com/amandaiyya/meetkind.git)

## Table of Contents

- [Features](#features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Location Services and API Integrations](#Location-Services-and-API-Integrations)
- [Core Technical Highlights](#core-technical-highlights)
- [Authentication and Data Persistence](#authentication-and-data-persistence)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Engineering Challenges and Design Trade-offs](Engineering-Challenges-and-Design-Trade-offs)
- [Future Improvements](#future-improvements)
- [What I Learned](What-I-Learned)

## Features

### Smart Meetup Planning
- Select a venue category, such as cafes or restaurants.
- Enter your location and multiple friends' locations using address inputs.
- Calculate a central meeting point from all participant coordinates.
- Dynamically determine a search radius based on the geographical distribution of participants.
- Discover nearby venues within the calculated radius.

### Route-Based Venue Recommendations
- Enrich venue results with travel distance and travel time information.
- Compare venues using aggregated travel metrics across participants.
- Rank venues to identify convenient meeting options.
- Consider travel fairness so that a centrally located venue is not selected solely by geographical proximity.
- Open a selected venue directly in Google Maps for navigation.

### Authentication and Accounts
- Register using email and password.
- Sign in using Google OAuth.
- Securely hash passwords using bcrypt.
- Validate authentication and session information using Auth.js.
- Save plans for authenticated users and access previous plans from their account dashboard.

### State Management and Personalization
- Use Zustand to manage temporary planning results for unauthenticated users.
- Preserve temporary plan data across page navigation and refreshes using client-side persistence.
- Implement light and dark themes using Zustand.
- Provide interactive forms with React Hook Form and Zod validation.
- Display user feedback through toast notifications.

### Email Services
- Integrate Nodemailer with Google Gmail SMTP for application email delivery.
- Use React components to build reusable email templates.

### User Interface
- Build a responsive interface with Tailwind CSS.
- Use Swiper for interactive carousel components.
- Implement reusable custom SVG icons and logos as React components.
- Support theme styling across light and dark modes.

## How It Works

MeetKind follows a location-processing and route-ranking workflow to generate personalized meetup recommendations.

```mermaid
flowchart TD
    A[Select venue category] --> B[Enter participant addresses]
    B --> C[Geocode addresses into coordinates]
    C --> D[Calculate central meeting point]
    D --> E[Determine search radius]
    E --> F[Discover nearby venues]
    F --> G[Retrieve travel routes and metrics]
    G --> H[Calculate aggregate travel scores]
    H --> I[Rank and return suitable venues]
    I --> J[Display results to the user]
    J --> K[Open venue in Google Maps]
    J --> L{User authenticated?}
    L -->|Yes| M[Save plan to MongoDB]
    L -->|No| N[Keep temporary results in Zustand]
```

### 1. Collect Participant Locations

The user selects a venue category and enters their own address along with the addresses of their friends. Multiple friend locations can be included in a single plan.

### 2. Calculate the Meeting Area

The application converts the submitted addresses into geographic coordinates and calculates a central point representing all participants' locations.

A search radius is then determined from the geographic distribution of those coordinates, allowing the venue search area to adapt to the locations being considered.

### 3. Discover Nearby Venues

The application searches for venues matching the selected category within the calculated search area. This produces a candidate list of cafes or restaurants that could serve as the meeting destination.

### 4. Enrich Venues with Routing Information

Each candidate venue is evaluated against the participants' locations using route information. The resulting venue data includes travel distances and travel times for comparison.

### 5. Rank Venues

The application aggregates route metrics for each venue, including:

- Total travel time across participants.
- Total travel distance across participants.
- Average travel time.
- Average travel distance.
- Travel-time standard deviation as a measure of travel fairness.

The ranking logic evaluates these metrics to prioritize convenient venues while accounting for differences in participants' journeys.

### 6. Display Recommendations

The best-ranked venues are displayed as results. Users can compare the recommendations and open a selected venue in Google Maps to continue with navigation.

### 7. Save or Preserve the Plan

Authenticated users can save their plans to MongoDB and revisit them through their account history. Unauthenticated users can view temporary results using Zustand without requiring an account for a finite duration.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Next.js 15 App Router, TypeScript |
| Styling | Tailwind CSS |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Auth.js v5, Google OAuth |
| Form Management | React Hook Form |
| Validation | Zod |
| Client State | Zustand |
| HTTP Requests | Axios |
| Password Security | bcrypt |
| Email Delivery | Nodemailer, Google Gmail SMTP |
| UI Components | Swiper, Heroicons, custom SVG components |
| Notifications | React Hot Toast |
| Performance Utilities | use-debounce |
| Deployment and Hosting | Vercel |

**External integrations:** Geocoding, venue discovery, route and travel-metric services, and Google Maps navigation.

## Location Services and API Integrations

MeetKind uses different services for address input and venue discovery.

| Service | Purpose |
|---|---|
| Photon | Address autocomplete and location suggestions |
| TomTom Search API | Discover nearby venues around the calculated meeting point |
| TomTom routing services | Retrieve route distance and travel-time information |
| Google Maps | Open selected venue locations for navigation |

### Why Photon and TomTom?

As an independent developer building a portfolio project, I needed to work within a limited budget while still implementing real-world geospatial functionality.

Commercial mapping platforms such as Google Maps Platform offer a broader ecosystem of geocoding, Places, and routing services, but usage-based billing and associated costs were important considerations for this project. I therefore chose Photon and TomTom for the relevant parts of the location workflow.

Photon and OpenStreetMap-based data sources can be useful for address discovery, while TomTom provides it's own venue-search and routing capabilities. However, the quality and precision of returned results depend on the service, geographic area, and available underlying data.

### Data Accuracy and Current Limitations

Location accuracy is an important limitation of MeetKind. During development, I recognized that address suggestions and returned coordinates may not always precisely represent the intended location, particularly in parts of India where geospatial coverage or address matching may be inconsistent.

This matters because the quality of the final recommendations depends on the accuracy of the initial participant coordinates and the availability of reliable venue and routing data.

A more comprehensive mapping-data solution, improved address validation, and better handling of ambiguous locations could improve recommendation quality in future iterations.

This was an important engineering trade-off: building a working location-based recommendation system with accessible services while identifying where better data quality could produce more reliable results.

## Core Technical Highlights

### Full-Stack Application Architecture

- Use Next.js App Router to build the frontend and server-side functionality within a single application.
- Implement API routes to process planning requests, calculate venue recommendations, and persist eligible plans.
- Use MongoDB and Mongoose for structured data persistence and database interactions.
- Use TypeScript to improve type safety across application components, API contracts, and data models.

### Route-Based Ranking Algorithm

MeetKind goes beyond finding venues near a midpoint. It evaluates how practical each candidate is for the entire group.

For each venue, the application calculates aggregate travel metrics and uses a ranking helper to compare candidates. Travel-time variability can also be incorporated to identify options where participants have more balanced journeys.

This separates the venue discovery process from the ranking process and makes the recommendation logic easier to maintain and refine.

### Persistent and Temporary Planning State

The planning flow supports both authenticated and unauthenticated users.

- **Authenticated users:** Plans can be persisted in MongoDB and retrieved from their account history.
- **Unauthenticated users:** Results can be maintained in a Zustand store with persistence for the current client-side planning session.
- **Saved-plan navigation:** Existing plans can be retrieved using their plan identifiers, allowing users to revisit previously generated results.

### Authentication and Authorization

Auth.js v5 supports email/password authentication and Google OAuth. Passwords are hashed with bcrypt, while server-side session information is used to identify authenticated users and associate plans with their accounts.

Protected account functionality separates personal plan history from temporary, unauthenticated planning data.

### Email Deliverability and Limitations

Emails are sent through Gmail SMTP, but successful sending does not guarantee inbox placement. Some verification emails may land in recipients' spam folders, particularly while the sender is establishing a sending reputation.

Recipients can mark legitimate messages as Not spam if necessary. Email delivery and spam filtering are ultimately controlled by the recipient's email provider.

Gmail SMTP is suitable for a low-volume portfolio project, but it has sending limits and is not a dedicated transactional email service. A production application with higher email volume may benefit from a dedicated email delivery provider.

### Validation and Error Handling

React Hook Form and Zod are used to validate form data and enforce input constraints. The Zod resolver connects schemas to form validation, helping keep validation rules consistent and reducing invalid input reaching server-side logic.

Axios and React Hot Toast support API communication and user-facing feedback throughout the application.

### Theme Management

Zustand manages light and dark theme preferences. Theme-aware styling allows the interface and custom SVG assets to adapt to the active theme.

## Authentication and Data Persistence

MeetKind supports two planning experiences.

| Capability | Guest User | Authenticated User |
|---|---|---|
| Create a meetup plan | Yes | Yes |
| View ranked venue results | Yes | Yes |
| Maintain temporary results | Zustand | Zustand as needed |
| Save plan history to MongoDB | No | Yes |
| Access saved plans from account dashboard | No | Yes |
| Sign in with Google OAuth | Available | Available |
| Register with email and password | Available | Available |

The planning API calculates venue recommendations and can save a plan when a valid authenticated session is available. The response provides the venue results and, when applicable, a plan identifier for retrieving saved data later.

## Project Architecture

MeetKind uses a full-stack Next.js architecture with clear responsibilities across its main layers.

```text
MeetKind
├── App Router Pages
│   ├── Planning Interface
│   ├── Venue Results
│   ├── Authentication Pages
│   └── Account Dashboard and Plan History
│
├── API Routes
│   └── Plan Creation and Venue Recommendation Logic
│
├── Authentication
│   ├── Auth.js Configuration
│   ├── Email and Password
│   └── Google OAuth
│
├── Data Layer
│   ├── MongoDB Connection
│   ├── Mongoose Models
│   └── Saved Plans
│
├── Client State
│   ├── Temporary Plan Results
│   └── Theme Preferences
│
└── External Integrations
    ├── Geocoding and Venue Search
    ├── Route and Travel Metrics
    ├── Google Maps Navigation
    └── Nodemailer and Google Gmail SMTP Email Delivery
```

## Getting Started

### Prerequisites

- Node.js compatible with Next.js 15.
- npm or another compatible package manager.
- A MongoDB database, such as MongoDB Atlas.
- Credentials for the authentication, email, and mapping services configured by the project.

### Installation

1. Clone the repository.

   ```bash
   git clone <https://github.com/amandaiyya/meetkind.git>
   cd meetkind
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Create a local environment file.

   ```bash
   cp .env.sample .env
   ```

   On Windows, create `.env` manually and copy the required variables from your sample environment file.

4. Configure your database connection, authentication secrets, OAuth credentials, email credentials, and mapping-service API keys.

5. Start the development server.

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

Check the repository's `package.json` for the available build, lint, and other scripts.

## Environment Variables

Create an `.env` file containing the variables required by your implementation. Typical configuration categories include:

| Configuration | Purpose |
|---|---|
| MongoDB connection URI | Connect to the database |
| Google GMAIL SMTP User(gmail id) and App Password | Enable email delivery |
| Base url | Email Templates and other redirects |
| Auth.js secret | Secure authentication-related operations |
| Auth.js trusted-host setting, if required | Configure host trust for the deployment environment |
| Google OAuth client ID and secret | Enable Google sign-in |
| TOMTOM Routing API credentials | Retrieve travel distances and times |

**Security:** Never commit `.env`, database credentials, OAuth secrets, or private API keys to the repository. Provide an `.env.sample` file with variable names and placeholder values only.

## Engineering Challenges and Design Trade-offs

### 1. Balancing Travel Convenience Across a Group

Finding the geographical midpoint alone does not guarantee a convenient meeting place. Two venues at similar distances from the midpoint can have significantly different travel times for participants.

MeetKind therefore evaluates candidate venues using aggregated travel distances and travel times rather than relying exclusively on straight-line proximity. Travel-time variability can also help identify venues that offer a more balanced journey across the group.

### 2. Working Within Mapping API Constraints

As an independent developer, I had to select services that made it possible to implement address autocomplete, venue discovery, and routing without relying on an expensive commercial mapping stack.

Using Photon and TomTom allowed me to build the core workflow, while also exposing the limitations of geospatial data quality and coverage in the target region.

This created a clear improvement opportunity: enhance address resolution, handle uncertain coordinates more carefully, and evaluate alternative mapping providers when budget and access permit.

### 3. Adapting the Original Accessibility-Focused Idea

The initial concept placed a stronger emphasis on accessibility-aware meetup recommendations. However, reliable accessibility information for individual venues was not available through the data sources I could use.

Rather than present unsupported accessibility claims, I adapted the recommendation criteria to focus on the information that could actually be evaluated: travel distance, estimated travel time, and fairness across participants.

Accessibility-aware recommendations remain a potential future direction, subject to obtaining reliable venue-level accessibility data.

### 4. Supporting Both Guest and Authenticated Users

MeetKind allows users to explore recommendations without requiring registration. Zustand maintains temporary client-side planning state, while authenticated users can save plans to MongoDB and retrieve them through their account history.

### 5. Combining Multiple External Services

The recommendation workflow connects address autocomplete, geographic coordinate processing, venue discovery, route enrichment, ranking, and map navigation.

Each service has different response formats and data-quality characteristics. Keeping these responsibilities distinct makes the application easier to maintain and provides a foundation for replacing or upgrading individual services in the future.

## Future Improvements

- **Improved location accuracy:** Evaluate alternative geocoding and mapping-data providers to improve address resolution and venue recommendations, particularly in India.
- **Accessibility-aware recommendations:** Integrate reliable venue-level accessibility information, such as wheelchair access and step-free entrances, when trustworthy data becomes available.
- **Refined ranking algorithm:** Further tune the balance between total travel time, average travel distance, and travel-time fairness.
- **Venue quality filters:** Add ratings, price ranges, opening hours, and other useful venue attributes where supported by available data.
- **Interactive maps:** Display participant locations, the calculated meeting point, and recommended venues together.
- **API efficiency:** Explore caching, deduplication, and more efficient routing requests to reduce redundant external API calls.
- **Email Deliverability** A production application with higher email volume may benefit from a dedicated email delivery provider rather then Google SMTP.
- **Automated testing:** Expand test coverage for coordinate processing, ranking logic, authentication, API routes, and saved-plan retrieval.
- **Graceful handling of uncertain data:** Improve validation and user feedback when addresses are ambiguous, coordinates are imprecise, or external services return incomplete results.

## What I Learned

Building MeetKind involved working across frontend development, server-side application logic, database persistence, authentication, and external API integration.

Key areas of practical experience include:

- Designing a full-stack application with Next.js App Router and TypeScript.
- Modeling application data and performing database operations with MongoDB and Mongoose.
- Implementing authentication using Auth.js, including Google OAuth and credential-based login.
- Managing client-side state and persisted preferences with Zustand.
- Integrating address-based location discovery with route-aware venue recommendations.
- Designing a ranking algorithm using aggregated metrics and travel-time fairness.
- Validating user input with Zod and React Hook Form.
- Supporting different data-persistence requirements for guest and authenticated users.

## License and Usage

MeetKind is a personal portfolio project developed for learning and demonstration purposes.

The source code is shared to showcase my full-stack development skills and project implementation. No open-source license has been granted. All rights are reserved by the copyright holder.

Commercial use or redistribution the project is not granted by default.