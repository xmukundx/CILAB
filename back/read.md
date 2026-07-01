# Refactor Backend to MVC Architecture

Restructured the Express backend in the `back` directory from a single `server.js` file into a Model-Controller-Route (MVC without V) structure. This improves code maintainability, separation of concerns, and scalability.

## Changes

Splited the backend into the following directory structure:
- **`back/models/`**: SQL queries wrapped in model functions.
- **`back/controllers/`**: Route request/response handlers.
- **`back/middleware/`**: Existing `auth.js` and a new `upload.js` for multer.
- **`back/routes/`**: Express routing definition files.
- **`back/server.js`**: Core entry point setting up Express middleware and bootstrapping the route index.

---

### Components & Files

#### [upload.js](file:///d:/Coding/lab-page/back/middleware/upload.js)
Multer disk storage configuration for file uploads.

#### [userModel.js](file:///d:/Coding/lab-page/back/models/userModel.js)
SQL model for fetching users.
- `findByUsername(username)`

#### [aboutModel.js](file:///d:/Coding/lab-page/back/models/aboutModel.js)
SQL model for fetching and updating about info.
- `getAbout()`
- `createAbout(content)`
- `updateAbout(id, content)`

#### [highlightModel.js](file:///d:/Coding/lab-page/back/models/highlightModel.js)
SQL model for highlights management.
- `getAll()`
- `create(title, description, image_url, date)`
- `update(id, title, description, image_url, date)`
- `delete(id)`

#### [memberModel.js](file:///d:/Coding/lab-page/back/models/memberModel.js)
SQL model for member management.
- `getAll()`
- `create(name, role, bio, image_url)`
- `update(id, name, role, bio, image_url)`
- `delete(id)`

#### [publicationModel.js](file:///d:/Coding/lab-page/back/models/publicationModel.js)
SQL model for publications management.
- `getAll()`
- `create(title, authors, year, link)`
- `update(id, title, authors, year, link)`
- `delete(id)`

#### [supervisorModel.js](file:///d:/Coding/lab-page/back/models/supervisorModel.js)
SQL model for supervisor details management.
- `getSupervisor()`
- `create(name, bio, contact_email, image_url)`
- `update(id, name, bio, contact_email, image_url)`

#### [authController.js](file:///d:/Coding/lab-page/back/controllers/authController.js)
Handles login, token signature, cookies, verify endpoint response, and logout.

#### [aboutController.js](file:///d:/Coding/lab-page/back/controllers/aboutController.js)
Handles request mapping for get/update about contents.

#### [highlightController.js](file:///d:/Coding/lab-page/back/controllers/highlightController.js)
Handles request mapping for highlight CRUD.

#### [memberController.js](file:///d:/Coding/lab-page/back/controllers/memberController.js)
Handles request mapping for member CRUD.

#### [publicationController.js](file:///d:/Coding/lab-page/back/controllers/publicationController.js)
Handles request mapping for publication CRUD.

#### [supervisorController.js](file:///d:/Coding/lab-page/back/controllers/supervisorController.js)
Handles request mapping for supervisor info updates.

#### [uploadController.js](file:///d:/Coding/lab-page/back/controllers/uploadController.js)
Handles mapping of single-file uploaded payload path.

#### [authRoutes.js](file:///d:/Coding/lab-page/back/routes/authRoutes.js)
Defines authentication routes.

#### [aboutRoutes.js](file:///d:/Coding/lab-page/back/routes/aboutRoutes.js)
Defines about page content routes.

#### [highlightRoutes.js](file:///d:/Coding/lab-page/back/routes/highlightRoutes.js)
Defines highlights routes.

#### [memberRoutes.js](file:///d:/Coding/lab-page/back/routes/memberRoutes.js)
Defines team members routes.

#### [publicationRoutes.js](file:///d:/Coding/lab-page/back/routes/publicationRoutes.js)
Defines publications routes.

#### [supervisorRoutes.js](file:///d:/Coding/lab-page/back/routes/supervisorRoutes.js)
Defines supervisor details routes.

#### [uploadRoutes.js](file:///d:/Coding/lab-page/back/routes/uploadRoutes.js)
Defines file upload routes.

#### [index.js](file:///d:/Coding/lab-page/back/routes/index.js)
Main router file aggregating and exporting all above routes under their `/api` prefixes.

#### [MODIFY] [server.js](file:///d:/Coding/lab-page/back/server.js)
Removes raw route mappings, database queries, and custom hash functions. Loads routes index, hooks static routes, and starts server listening.

