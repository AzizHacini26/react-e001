# Problem Reporter App

A simple web application for users to report problems they encounter in your apps. This helps you collect and organize user feedback without needing direct calls.

## Features

- **Simple Form**: Users can submit problem reports with:
  - Problem title
  - Detailed description
  - Location where the problem occurred
- **MySQL Database**: All reports are saved to a MySQL database
- **Admin View**: See all reported problems in real-time
- **Modern UI**: Clean, responsive design

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server

## Installation

1. Navigate to the project folder:
```bash
cd problem-reporter
```

2. Install dependencies:
```bash
npm install
```

3. Set up MySQL:
   - Make sure MySQL is running on your system
   - Update the database credentials in `server.js`:
     ```javascript
     const pool = mysql.createPool({
       host: 'localhost',
       user: 'root',
       password: 'YOUR_PASSWORD', // Change this
       database: 'problem_reporter',
       // ...
     })
     ```

## Running the Application

You need to run two servers:

### 1. Backend Server (API + MySQL)
```bash
npm run server
```
This starts the Express server on http://localhost:3001

### 2. Frontend Server (React)
Open a new terminal and run:
```bash
npm run dev
```
This starts the Vite development server on http://localhost:5173

## Usage

1. Open your browser and go to http://localhost:5173
2. Fill in the form:
   - **Problem Title**: Brief summary of the issue
   - **Problem Description**: Detailed explanation
   - **Location**: Where the problem occurred (e.g., "Login page", "Settings screen")
3. Click "Submit Problem Report"
4. The report will be saved to MySQL and displayed in the "Recent Problems Reported" section

## For Admin/Developer

- View all submitted problems on the main page
- Access the database directly using MySQL client:
  ```sql
  USE problem_reporter;
  SELECT * FROM problems ORDER BY created_at DESC;
  ```

## Project Structure

```
problem-reporter/
├── src/
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # React entry point
│   └── index.css        # Styles
├── public/              # Static assets
├── server.js            # Express backend with MySQL
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── index.html           # HTML template
```

## Customization

- **Styling**: Edit `src/index.css`
- **Database Config**: Modify connection settings in `server.js`
- **Form Fields**: Add more fields in `src/App.jsx` and update `server.js` accordingly

## Deployment

For production:

1. Build the frontend:
   ```bash
   npm run build
   ```

2. Update the API URL in `src/App.jsx` to your production server URL

3. Deploy the backend and serve the built files

## License

MIT
