# Vendor Registration System

A Node.js application for managing vendor registrations using Express.js, Prisma ORM, and PostgreSQL database.

## Features

- Vendor registration with validation
- View list of all registered vendors
- PostgreSQL database integration using Prisma ORM
- Email uniqueness validation
- Responsive design
- Error handling and user feedback
- Automatic timestamps for registration and updates

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **View Engine**: EJS
- **Frontend**: HTML, CSS (Embedded in EJS templates)

## Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- PostgreSQL database (can be hosted on Railway.app or any other provider)
- npm (Node Package Manager)

## Installation

1. Clone the repository or download the source code:
   ```bash
   git clone <repository-url>
   cd practice4two
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add your PostgreSQL connection string:
     ```
     DATABASE_URL="postgresql://username:password@hostname:port/database"
     ```

4. Initialize Prisma and create database tables:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

## Project Structure

```
practice4two/
├── prisma/
│   └── schema.prisma    # Database schema definition
├── views/
│   ├── vendorForm.ejs   # Vendor registration form template
│   ├── success.ejs      # Success page template
│   └── vendors.ejs      # Vendors list template
├── .env                 # Environment variables (do not commit)
├── index.js            # Main application file
├── package.json        # Project dependencies and scripts
└── README.md          # Project documentation
```

## Database Schema

The Vendor model includes the following fields:

```prisma
model Vendor {
  id              Int      @id @default(autoincrement())
  name            String
  email           String   @unique
  phone           String
  address         String
  businessType    String
  registrationDate DateTime @default(now())
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

## API Routes

- `GET /` - Display vendor registration form
- `POST /register-vendor` - Submit vendor registration
- `GET /vendors` - View list of all vendors

## Starting the Application

1. Start the server:
   ```bash
   npm start
   ```

2. Access the application:
   - Open your browser and navigate to `http://localhost:8000`
   - The registration form will be displayed on the home page
   - Access the vendors list at `http://localhost:8000/vendors`

## Form Fields

The vendor registration form includes the following fields:

- **Company Name**: Name of the vendor company
- **Email Address**: Unique email address for the vendor (used for identification)
- **Phone Number**: Contact number
- **Business Address**: Physical address of the business
- **Business Type**: Type of business (dropdown with options)
  - Manufacturer
  - Distributor
  - Service Provider
  - Retailer
  - Wholesaler
  - Other

## Error Handling

The application includes error handling for:
- Duplicate email addresses
- Database connection issues
- Invalid form submissions

## Maintenance

### Updating Dependencies

To update project dependencies:
```bash
npm update
```

### Database Migrations

When modifying the database schema:
1. Update the `schema.prisma` file
2. Run migrations:
   ```bash
   npx prisma migrate dev --name <migration-name>
   ```

## Security Considerations

- The `.env` file contains sensitive information and should not be committed to version control
- Email addresses are enforced to be unique
- Input validation is performed on both client and server side
- Database queries are protected against SQL injection through Prisma

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

[Add your license information here]

## Support

For support, please [add contact information or support instructions]