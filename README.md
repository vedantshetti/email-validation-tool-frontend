# Email Validation Tool - Frontend

Modern React frontend for the email validation tool with beautiful UI and seamless user experience.

## Features

- 🎨 Beautiful and modern UI design
- 📁 Drag & drop file upload
- 📊 Real-time validation statistics
- 📥 Download validated results
- ✉️ Single email validation
- 📱 Fully responsive design
- 🎯 Interactive progress tracking

## Tech Stack

- React 18
- React Dropzone
- Axios
- React Icons
- React Toastify
- CSS3 with animations

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the frontend directory (optional):

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

Development mode:
```bash
npm start
```

Build for production:
```bash
npm run build
```

The app will run on `http://localhost:3000`

## Features Breakdown

### Bulk Validation
- Upload Excel files (.xlsx, .xls, .csv)
- Drag and drop support
- Real-time upload progress
- Comprehensive validation statistics
- Download validated results as Excel file

### Single Email Validation
- Quick validation for individual emails
- Real-time format and domain checking
- Detailed validation results

### Statistics Display
- Total emails processed
- Valid/Invalid counts
- Format validation errors
- Domain validation errors
- Visual progress bars
- Success rate percentage

## Component Structure

```
src/
├── components/
│   ├── Header.js
│   ├── Footer.js
│   ├── FileUpload.js
│   ├── ValidationResults.js
│   └── SingleEmailValidator.js
├── services/
│   └── api.js
├── App.js
├── App.css
├── index.js
└── index.css
```

## API Integration

The frontend communicates with the backend through REST APIs:
- `POST /api/emails/upload` - Upload and validate
- `GET /api/emails/download/:filename` - Download results
- `POST /api/emails/validate` - Single email validation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
