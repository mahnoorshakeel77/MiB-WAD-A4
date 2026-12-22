# Muse in Beauty (MiB)
## WAD CS324 — Assignment 4: Final Project

### Project Members

- Mahnoor Shakeel (04072413032)  Vercel Link: https://mib-wad-a4-mahnoor-shakeel.vercel.app/
- Hibba Hussain (04072413003)   Vercel Link: https://mibwada4.vercel.app/

## 1. Project Description

Muse in Beauty, better known as MiB, is an AI-based personal makeup
artist and coach designed to make makeup more accessible, personalized,
and easier to understand. The website assists users in discovering
makeup looks suited to their facial features, skin type, personal
preferences, skill level, outfits, and occasions.

MiB allows users to analyze their selfies, recreate makeup looks from
reference images, and receive makeup recommendations for specific events
or outfits. Users can also maintain their own Makeup Vault, share their
makeup preferences, create a product wishlist, and save their favourite
makeup looks for future reference.

The purpose of MiB is to provide personalized makeup guidance by combining
artificial intelligence with individual user information, including the
makeup products users already own.

## 2. Extensions Implemented in Assignment 4

This assignment extends the website developed in the previous assignments
into a functional full-stack web application through the implementation
of additional pages, improved JavaScript functionality, MongoDB integration,
and AI agent integration.

### 2.1 Newly Implemented Pages

The following pages were implemented in Assignment 4:

| Page Name | File Name |
|-----------|-----------|
| Recreate a Look | recreate_page.html |
| Style My Event/Outfit | style_page.html |
| Add My Products / Makeup Vault | add_products_page.html |
| Share My Preferences | share_preferences_page.html |
| My Profile | profile_page.html |
| Sign Up | signup_page.html |
| Log In | login_page.html |
| Frequently Asked Questions | faq_page.html |
| Privacy Policy | privacy_page.html |
| Contact | contact_page.html |

Individual CSS and JavaScript files were created for each additional
page to maintain consistency with the existing project structure and
original wireframes.

### 2.2 Improvements to Existing Pages

The following pages from previous assignments were extended:

- Landing Page
- Home Page
- Analyze My Selfies
- My Looks
- Wishlist

The following improvements were made:

- Fixed broken navigation links.
- Corrected the dynamically rendered header and footer.
- Added My Looks and Wishlist to the navigation bar.
- Improved the consistency of the website's styling.
- Corrected existing JavaScript functionality.
- Improved dynamic content rendering and event handling.
- Connected existing pages and forms to the backend and database.
- Replaced predefined makeup routines with personalized AI-generated
  recommendations on the relevant pages.

### 2.3 Form Validation and Submission

The individual form validation tasks from the previous assignment were
integrated into the actual website pages.

#### Share My Preferences — Mahnoor Shakeel

The individual preferences form was incorporated into the Share My
Preferences page.

The form collects information such as:

- Preferred name
- Alternative email address
- Alternative contact number
- Age
- Preferred makeup styles
- Skin type
- Geographical region
- Makeup skill level
- Climate
- Occupation
- Gender
- Whether the user wears glasses
- Additional makeup preferences

Input validation was implemented using regular expressions, numerical
constraints, required field validation, checkbox validation, and
JavaScript events.

Appropriate error messages are displayed when invalid information is
entered. Valid information is submitted and stored in MongoDB.

#### Add to Makeup Vault — Hibba Hussain

A functional product registration form was implemented on the Add My
Products page.

The form allows users to select:

- Makeup brand
- Product category
- Product name
- Product shade
- Product quantity
- Product finish
- Favourite products

Dependent dropdown lists were implemented so that available products
and shades change according to the selected brand and product category.

Users can also manually enter products or shades that are not available
in the predefined catalogue.

Products added to the Makeup Vault are dynamically displayed below
the form, stored in MongoDB, and can be removed by the user.

### 2.4 Account Management

The Sign Up and Log In pages were implemented and connected to
MongoDB.

The registration form collects the user's name, username, password,
and contact information. Duplicate usernames and invalid inputs
are rejected.

Passwords are hashed before being stored in the database. During
login, the submitted credentials are verified against the registered
account.

Session-based authentication was implemented to ensure that users
can only access and modify their own personal information.

The My Profile page allows users to view their account information,
update their display name, log out, and delete their account.

### 2.5 My Looks and Wishlist

The My Looks and Wishlist pages were extended from displaying predefined
content to maintaining personalized user collections.

Users can:

- Save AI-generated makeup looks.
- View previously saved makeup guides.
- Sort saved looks according to date, required time, and skill level.
- Remove saved looks.
- Add products to their wishlist.
- Filter wishlist products according to category.
- Remove products from their wishlist.

The original predefined looks and product recommendations were retained
as separate sources of inspiration.

## 3. MongoDB Integration

MongoDB Atlas was integrated into MiB to provide persistent storage
for user accounts and personalized website information.

Previously, the website relied on browser-based storage. This was
replaced with database-backed storage so that information remains
available after the user refreshes the website, logs out, or accesses
their account from another device.

### 3.1 Steps Followed for MongoDB Integration

1. A new project was created on MongoDB Atlas for MiB.

2. A free MongoDB cluster was created within the project.

3. A database user was created with the required database permissions,
   and network access was configured.

4. The MongoDB connection string was obtained using the Node.js
   driver connection option.

5. Express, Mongoose, and dotenv were installed using npm.

6. The MongoDB connection string was stored in an environment variable
   inside the local .env file to protect sensitive credentials.

7. A database connection was established using Mongoose in
   services/database.js.

8. Mongoose schemas and models were created to define the structure
   of user information, authenticated sessions, and authentication
   attempt records.

9. Express API routes were implemented to perform database operations
   according to requests received from the frontend.

10. The existing frontend forms were connected to these API routes
    using JavaScript and the Fetch API.

11. User information was stored, retrieved, updated, and deleted
    according to the authenticated user's requests.

### 3.2 Database Structure

The MiB database contains the following collections:

#### Users Collection

Each user document contains:

- Name
- Username
- Contact information
- Hashed password
- Makeup preferences
- Makeup Vault products
- Wishlist products
- Saved makeup looks
- Submitted feedback
- Account creation and modification timestamps

Preferences, Makeup Vault products, wishlist products, and saved
makeup looks are stored as embedded data within the corresponding
user document.

#### Sessions Collection

Stores information about authenticated user sessions. Sessions are
used to maintain authentication and associate requests with the
correct registered user.

#### Attempts Collection

Stores temporary records of authentication attempts to limit repeated
registration and login requests.

### 3.3 Database Operations Implemented

The application implements CRUD operations:

| Operation | Functionality |
|-----------|---------------|
| Create | Register accounts, add products, save looks, and submit feedback |
| Read | Retrieve profiles, preferences, vault, wishlist, and saved looks |
| Update | Update account information and makeup preferences |
| Delete | Remove products, saved looks, wishlist items, and user accounts |

## 4. AI Agent Integration

Artificial intelligence was integrated into MiB to generate personalized
makeup recommendations and detailed makeup application guides.

The AI functionality was implemented using the Vercel AI SDK with
Google Gemini as a direct model provider.

### 4.1 AI Model and SDK Used

- AI SDK: Vercel AI SDK
- AI Provider: Google Generative AI
- Provider Package: @ai-sdk/google
- AI Model: Gemini 3.5 Flash-Lite
- Model Identifier: gemini-3.5-flash-lite
- Agent Implementation: ToolLoopAgent
- Structured Output Validation: Zod

The selected model supports both text and image inputs, allowing
the application to process user-provided information, selfies,
reference makeup images, and outfit photographs.

The generated responses consist of structured text-based makeup
recommendations and application guides.

### 4.2 Steps Followed for AI Integration

1. An API key was obtained from Google AI Studio.

2. The Vercel AI SDK, Google provider package, and Zod were installed
   using npm.

3. The API key was stored in the local .env file using the
   GOOGLE_GENERATIVE_AI_API_KEY environment variable.

4. Gemini 3.5 Flash-Lite was configured as the model used by the
   application.

5. A makeup assistant agent was implemented using ToolLoopAgent
   in services/makeupAgent.js.

6. Instructions were provided to the agent defining its role as
   a personal makeup artist and coach.

7. Structured response schemas were created using Zod to ensure
   that AI responses follow a predefined and consistent format.

8. Separate API endpoints were implemented for Analyze My Selfies,
   Recreate a Look, and Style My Event/Outfit.

9. The frontend was connected to these endpoints using the Fetch API.
   User inputs and uploaded images are validated before being sent
   to the backend.

10. Relevant information about the authenticated user is retrieved
    from MongoDB, including makeup preferences, Makeup Vault products,
    wishlist products, and recent saved makeup looks.

11. The retrieved information and current user inputs are passed
    to the AI agent to generate personalized recommendations.

12. The structured AI response is returned to the frontend in JSON
    format.

13. JavaScript and DOM manipulation are used to dynamically render
    the generated makeup looks and their corresponding guides.

14. Users can select and save their preferred makeup looks, which
    are then stored in MongoDB and displayed on the My Looks page.

### 4.3 Analyze My Selfies

The user provides a selfie along with information regarding their
skin type, preferred look, makeup skill level, and additional
requirements.

The AI agent analyzes visible makeup-related facial features and
combines these observations with the user's stored preferences
and Makeup Vault.

The AI generates between three and five personalized makeup look
recommendations. The user can select any recommended look to view
its detailed makeup application guide.

### 4.4 Recreate a Look

The user uploads a reference image of a makeup look they wish
to recreate.

The AI analyzes the visible makeup colours, placement, finishes,
and application techniques in the reference image.

The user can specify whether the AI should consider their existing
Makeup Vault, makeup preferences, and recommendations for new products.

The AI generates a detailed step-by-step guide explaining how the
reference look can be recreated.

### 4.5 Style My Event/Outfit

The user provides information about an occasion, outfit colours,
event time, theme, and optionally an outfit photograph.

The AI considers this information alongside the user's stored
makeup preferences and products.

Between three and five makeup look recommendations are generated
according to the provided event or outfit information.

The user can select any recommended look to view its detailed guide.

### 4.6 Structure of AI-Generated Makeup Guides

Each generated makeup guide contains:

- Makeup look name
- Description of the look
- Estimated completion time
- Required skill level
- Recommended makeup products
- Required brushes and tools
- Numbered application steps
- Product recommendations for individual steps
- Application and blending techniques

The structured format allows the responses to be displayed consistently
with the existing website design instead of displaying unformatted
AI-generated text.

## 5. Deployment

The application is configured for deployment on Vercel using GitHub.

The project files are uploaded to the individual GitHub repositories
of both group members, and separate Vercel deployments are created.

Sensitive credentials are excluded from the GitHub repositories using
.gitignore. The MongoDB connection string and Gemini API key are
configured separately through Vercel environment variables.

## 6. AI-Assisted Development — Representative Prompts

The following representative prompts describe the requirements and
development questions that guided the AI-assisted implementation of
the project. They are reconstructed examples rather than verbatim
conversation transcripts.

### Prompt 1 — Completing the Existing Website

We have been working on a website called Muse in Beauty for our Web
Application Development course. In the previous assignments, we
implemented the frontend design using HTML and CSS and integrated
certain JavaScript functionalities, such as dynamic content rendering,
form validation, sorting, and filtering. However, some of our planned
pages have not been implemented completely, and the website is not
fully functional yet.

Guide us in completing the remaining pages and fixing the existing
navigation and JavaScript-related problems. The website should remain
consistent with our original wireframes, and each additional page
should have its own HTML, CSS, and JavaScript file. Integrate our
individual form validation assignments into the actual website pages.
The code should be clean, well-commented, and easy for undergraduate
students to understand and explain during a viva. Use the concepts
covered in our Web Application Development course wherever applicable.

### Prompt 2 — MongoDB Integration and Account Management

Our website currently contains functional frontend pages, but the
user information and makeup-related data are not being stored in a
centralized database. We have been asked to integrate MongoDB into
our final project.

Guide us in connecting our existing website to MongoDB Atlas using
Node.js, Express, and Mongoose. The database should maintain separate
information for each registered user, including their username,
password, contact information, makeup preferences, Makeup Vault,
wishlist, and saved makeup looks.

Implement the required schemas, models, and API routes so that users
can create accounts, log in using verified credentials, and perform
the necessary CRUD operations. Ensure that only the authenticated
user can access or modify their information. Explain how the frontend
forms communicate with the backend and how information is stored and
retrieved from MongoDB. Keep the implementation understandable and
avoid introducing unnecessary frameworks or complex abstractions.

### Prompt 3 — AI Agent Integration Using Vercel AI SDK

The main purpose of our website is to provide users with personalized
makeup recommendations and application guides using artificial
intelligence. Our professor has instructed us to integrate an AI agent
such that data is passed to the agent and its generated response is
appropriately displayed on the website.

For MiB, this functionality is required on the Analyze My Selfies,
Recreate a Look, and Style My Event/Outfit pages. Analyze and Style
should generate between three and five makeup look recommendations,
whereas Recreate should analyze a user-provided reference image
and generate a detailed guide explaining how to recreate that look.

Guide us in implementing this functionality using the Vercel AI SDK
with a direct model provider instead of AI Gateway. Select a model
that supports both text and image inputs and provides a free API
usage tier suitable for an academic project. Explain how to obtain
the API key, configure the model, construct instructions for the
agent, pass user inputs to the agent, and return the generated
response in a structured format.

### Prompt 4 — Personalizing AI Responses Using MongoDB

Since our website allows every user to maintain their own Makeup
Vault, makeup preferences, wishlist, and saved looks, we want this
information to be considered whenever a user requests AI-generated
makeup recommendations.

Explain how we can retrieve the relevant information of the currently
authenticated user from MongoDB and pass it to the AI agent together
with the data entered on the Analyze, Recreate, or Style page. The
AI should preferably recommend products that the user already owns
while considering their preferred makeup styles, skin type, skill
level, and additional requirements.

The implementation should distinguish between products owned by the
user and products present in their wishlist. It should also respect
the user's selected options regarding whether their preferences
and Makeup Vault should be considered. Sensitive information such
as passwords and contact details should not be passed to the AI model.

### Prompt 5 — Structured AI Responses and Dynamic Rendering

We do not want the response generated by the AI to appear as a large
block of unformatted text. Instead, the AI should generate makeup
recommendations in a structured format that can be displayed dynamically
using JavaScript and styled using our existing CSS.

For the Analyze and Style pages, the generated look recommendations
should appear as individually selectable cards. Once a user selects
a particular look, the website should display the corresponding
makeup guide, including its description, estimated completion time,
required skill level, recommended products, brushes, numbered steps,
and application techniques.

Guide us in defining a consistent JSON response structure, validating
the AI-generated data, and dynamically rendering the response using
DOM manipulation. The user should also be able to save their selected
look to MongoDB and retrieve it later through the My Looks page.

Keep the implementation consistent with our original website design
and ensure that the code is suitable for an undergraduate Web
Application Development project.
