# DasMock - Online Examination Management System

A comprehensive web application for managing online examinations with AI-powered features using OpenAI API.

## Features

### For Students
- 📚 **Take Exams Online**: Interactive exam interface with timer
- 📊 **View Results**: Detailed results with feedback
- 🏆 **Track Progress**: Dashboard showing exam history and scores
- 📱 **Responsive Design**: Works on all devices

### For Examiners
- ✏️ **Create Exams**: Build exams with multiple question types
- 🤖 **AI Question Generation**: Generate questions using OpenAI API
- ⚡ **Automated Marking**: AI-assisted marking for essays and short answers
- 📈 **Analytics**: Track student performance and exam statistics
- 📋 **Manage Results**: Review and release exam results

### Core Features
- 🔐 **Authentication**: Secure login/registration for students and examiners
- 🎯 **Multiple Question Types**: MCQ, Short Answer, Essay questions
- ⏱️ **Timed Exams**: Configurable exam duration with auto-submit
- 🎨 **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- 🗄️ **Database**: Robust data management with Prisma and SQLite

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **AI Integration**: OpenAI API for question generation and marking
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Authentication**: JWT-based authentication

## Quick Start

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (optional but recommended for AI features)

### Installation

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   
   Required variables:
   - `DATABASE_URL`: SQLite database file path
   - `JWT_SECRET`: Secret key for JWT tokens
   - `OPENAI_API_KEY`: Your OpenAI API key (optional)

3. **Set up the database**:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Demo Accounts

After running the seed script, you can use these demo accounts:

### Student Account
- **Email**: student@examPro.com
- **Password**: student123

### Examiner Account
- **Email**: examiner@examPro.com
- **Password**: examiner123

### Admin Account
- **Email**: admin@examPro.com
- **Password**: admin123

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── student/       # Student-specific endpoints
│   │   ├── examiner/      # Examiner-specific endpoints
│   │   └── admin/         # Admin endpoints
│   ├── auth/              # Authentication pages
│   ├── student/           # Student dashboard and pages
│   ├── examiner/          # Examiner dashboard and pages
│   └── admin/             # Admin dashboard and pages
├── components/            # Reusable React components
├── lib/                   # Utility libraries
│   ├── prisma.ts         # Database client
│   └── openai-service.ts # OpenAI integration
└── types/                 # TypeScript type definitions

prisma/
├── schema.prisma         # Database schema
└── seed.ts              # Database seeding script
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Student APIs
- `GET /api/student/exams` - Get available exams
- `POST /api/student/exam/[id]/start` - Start an exam
- `POST /api/student/exam/[id]/submit` - Submit exam answers
- `GET /api/student/attempts` - Get exam attempts
- `GET /api/student/results/[id]` - Get specific exam results

### Examiner APIs
- `GET /api/examiner/exams` - Get examiner's exams
- `POST /api/examiner/exams` - Create new exam
- `PUT /api/examiner/exams/[id]` - Update exam
- `DELETE /api/examiner/exams/[id]` - Delete exam
- `POST /api/examiner/questions/generate` - Generate questions with AI
- `GET /api/examiner/exam/[id]/results` - Get exam results

## OpenAI Integration

The application integrates with OpenAI API for:

1. **Intelligent Question Generation**:
   - Generate MCQ, short answer, and essay questions
   - Customizable difficulty levels and topics
   - Automatic answer key generation

2. **Automated Marking**:
   - AI-powered essay grading with detailed feedback
   - Short answer evaluation with partial credit
   - Consistent and fair marking criteria

### Setting up OpenAI

1. Get your API key from [OpenAI Platform](https://platform.openai.com/)
2. Add it to your `.env.local` file:
   ```
   OPENAI_API_KEY=your-api-key-here
   ```

## Database Schema

The application uses the following main entities:

- **Users**: Students, examiners, and admins
- **Exams**: Exam metadata and settings
- **Questions**: Individual questions with answers
- **ExamAttempts**: Student exam sessions
- **Answers**: Student responses to questions

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:seed` - Seed database with sample data

### Adding New Features

1. **Database Changes**: Update `prisma/schema.prisma` and run `npx prisma db push`
2. **API Routes**: Add new routes in `src/app/api/`
3. **Pages**: Create new pages in appropriate directories
4. **Components**: Add reusable components in `src/components/`

## Deployment

### Environment Setup

For production deployment, ensure you have:

1. **Database**: Set up a production database (PostgreSQL recommended)
2. **Environment Variables**: Configure all required environment variables
3. **OpenAI API**: Ensure your API key has sufficient credits

### Build and Deploy

```bash
npm run build
npm start
```

Or deploy to platforms like Vercel, Netlify, or any Node.js hosting service.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support:
- Check the [documentation](README.md)
- Create an [issue](https://github.com/your-repo/examPro/issues)
- Contact the development team

## Roadmap

- [ ] Real-time collaboration features
- [ ] Advanced analytics and reporting
- [ ] Mobile app development
- [ ] Integration with LMS platforms
- [ ] Video proctoring capabilities
- [ ] Multi-language support

---

Built with ❤️ using Next.js, OpenAI, and modern web technologies.

## 📋 Examiner Dashboard Features

The Examiner Dashboard provides comprehensive tools for creating and managing online examinations:

### 🎯 Core Features

#### Paper Creation
- **Paper 1 (MCQ)**: Multiple choice questions with math equation support
- **Paper 2 (Essays)**: Long-form answer questions with AI-powered marking
- **Mixed Papers**: Combination of MCQ and essay questions
- **Math Support**: Built-in LaTeX editor for mathematical equations and symbols
- **AI Question Generation**: OpenAI-powered question generation for any topic

#### Exam Management
- **Create & Edit**: Full CRUD operations for exams
- **Publish/Unpublish**: Control exam availability to students
- **Time Management**: Set duration and scheduling for exams
- **Question Builder**: Drag-and-drop interface for question creation

#### Student Management
- **Student Overview**: View all students who have attempted exams
- **Performance Analytics**: Track individual student progress and scores
- **Detailed Results**: View answers and provide feedback
- **Attempt History**: Complete timeline of student exam attempts

#### AI-Powered Features
- **Question Generation**: Generate questions based on topic and difficulty
- **Automated Marking**: AI assistance for essay and short-answer grading
- **Smart Feedback**: Automated feedback generation for student answers

### 🖥️ Dashboard Interface

#### Overview Tab
- Statistics cards showing total exams, published exams, attempts, and AI-generated content
- Quick action buttons for creating different paper types
- Recent exams overview with status indicators
- Performance metrics and analytics

#### Exams Tab
- Comprehensive table of all created exams
- Filter by type (MCQ, Essay, Mixed)
- Bulk operations for publishing/unpublishing
- Direct access to edit, view results, and delete exams

#### Students Tab
- List of all students with exam attempt history
- Performance metrics including average scores and completion rates
- Direct access to detailed student profiles
- Individual student analytics and progress tracking

### 🔧 Technical Features

#### Math Editor
- LaTeX support for complex mathematical expressions
- Symbol palette for quick insertion
- Preview functionality for equations
- Export to multiple formats

#### Question Types Supported
- **Multiple Choice**: With up to 6 options
- **True/False**: Boolean questions
- **Short Answer**: Brief text responses with AI marking
- **Essay**: Long-form answers with detailed AI evaluation

#### AI Integration
- **OpenAI GPT Integration**: For question generation and marking
- **Contextual Prompts**: Specialized prompts for different subjects
- **Adaptive Difficulty**: AI adjusts question difficulty based on requirements
- **Automated Scoring**: Consistent and fair AI-powered grading

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Intuitive Interface**: Clean, modern design with clear navigation
- **Real-time Updates**: Live status updates and notifications
- **Keyboard Shortcuts**: Quick actions for power users

### 🔐 Security & Access Control
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Separate interfaces for examiners and students
- **Data Validation**: Comprehensive input validation and sanitization
- **Audit Trail**: Complete logging of exam creation and modification activities
