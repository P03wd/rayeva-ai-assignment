I can see there's already a README file with content. Let me provide you with improved documentation that you can use to update it. Based on my analysis of the project structure, here's comprehensive documentation for your README:

```markdown
# Rayeva – AI Systems Assignment

## Project Overview

This project implements two AI-powered modules for sustainable commerce, focusing on reducing manual work, improving B2B proposals, and automating AI-based recommendations.

## Modules Implemented

### 🏷️ AI Auto-Category & Tag Generator
- Auto-assigns primary category and sub-category
- Generates 5–10 SEO tags
- Suggests sustainability filters (plastic-free, biodegradable, vegan, recycled)
- Returns structured JSON

### 💼 AI B2B Proposal Generator
- Suggests sustainable product mix
- Budget allocation within provided limit
- Estimated cost breakdown
- Impact summary for sustainability
- Returns structured JSON

> **Note**: Originally designed for OpenAI API, this project uses Hugging Face free models with fallback JSON to ensure consistent outputs without billing.

## Architecture Overview

```
rayeva-ai-assignment/
├── server.js               # Express server and API routes
├── package.json            # Dependencies and project config
├── .env                    # Environment variables (API keys)
├── services/
│   ├── categoryService.js  # AI Auto-Category & Tag Generator logic
│   └── proposalService.js  # B2B Proposal Generator logic
├── lib/
│   └── huggingface.js      # AI service wrapper (Hugging Face API)
├── api/
│   ├── category/
│   │   └── route.js        # Category API endpoint
│   └── proposal/
│       └── route.js        # Proposal API endpoint
└── node_modules/
```

### Workflow
1. Client sends POST request to [/api/category](cci:9://file:///c:/Users/Priya/rayeva-ai-assignment/api/category:0:0-0:0) or [/api/proposal](cci:9://file:///c:/Users/Priya/rayeva-ai-assignment/api/proposal:0:0-0:0)
2. Server calls AI service in [services/](cci:9://file:///c:/Users/Priya/rayeva-ai-assignment/services:0:0-0:0) which either:
   - Uses Hugging Face API to generate text, or
   - Returns mock JSON as fallback for structured output
3. Server returns structured JSON response to client

## API Endpoints

### 1. Category Generator

**URL**: `POST /api/category`

**Request Body**:
```json
{
  "description": "Bamboo toothbrush with biodegradable handle"
}
```

**Response**:
```json
{
  "category": "Personal Care",
  "subCategory": "Oral Care",
  "tags": ["bamboo toothbrush", "eco toothbrush", "biodegradable toothbrush"],
  "sustainabilityFilters": ["plastic-free", "biodegradable", "eco-friendly"]
}
```

### 2. B2B Proposal Generator

**URL**: `POST /api/proposal`

**Request Body**:
```json
{
  "budget": 50000
}
```

**Response**:
```json
{
  "products": [
    { "name": "Bamboo Water Bottle", "quantity": 100, "estimatedCost": 20000 },
    { "name": "Recycled Notebook", "quantity": 200, "estimatedCost": 15000 }
  ],
  "budgetAllocation": 50000,
  "impactSummary": "This proposal reduces plastic waste and promotes recycled materials."
}
```

### 3. Testing Endpoints (Browser Access)

- `GET /` - Home route (server status)
- `GET /test-category` - Test category generation with sample data
- `GET /test-proposal` - Test proposal generation with sample budget

## Environment Setup

Create [.env](cci:7://file:///c:/Users/Priya/rayeva-ai-assignment/.env:0:0-0:0) file in project root:

```env
HF_API_KEY=hf_your_huggingface_token_here
PORT=3000
```

> **Important**: Do not push [.env](cci:7://file:///c:/Users/Priya/rayeva-ai-assignment/.env:0:0-0:0) to GitHub. Add it to `.gitignore`.

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <your-github-repo>
   cd rayeva-ai-assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Create [.env](cci:7://file:///c:/Users/Priya/rayeva-ai-assignment/.env:0:0-0:0) file with your Hugging Face API key
   - Get your free API key from [Hugging Face](https://huggingface.co/settings/tokens)

4. **Start the server**:
   ```bash
   node server.js
   ```

5. **Test the APIs**:
   - Use Postman, Thunder Client, or any API client
   - Or visit the browser testing endpoints

## Dependencies

- **express** (v5.2.1) - Web framework
- **axios** (v1.13.6) - HTTP client for API calls
- **openai** (v6.27.0) - OpenAI SDK (for future integration)
- **dotenv** (v17.3.1) - Environment variable management

## Fallback Logic

If Hugging Face API is unavailable or slow, the project returns predefined JSON outputs:
- Ensures demo works reliably without needing paid API keys
- Provides consistent structure for testing
- Maintains functionality during API outages

## Testing Guide

### Using Postman/Thunder Client

1. **Category Generation Test**:
   - Method: POST
   - URL: `http://localhost:3000/api/category`
   - Body: JSON with `description` field

2. **Proposal Generation Test**:
   - Method: POST
   - URL: `http://localhost:3000/api/proposal`
   - Body: JSON with `budget` field

### Using Browser

1. Start server: `node server.js`
2. Visit `http://localhost:3000/test-category`
3. Visit `http://localhost:3000/test-proposal`

## Key Features

✅ **Structured AI outputs** - Consistent JSON responses  
✅ **Business logic grounding** - Categories, budget, sustainability focus  
✅ **Clean architecture** - Separated concerns (server, services, lib)  
✅ **Practical usefulness** - Ready-to-test endpoints  
✅ **Creativity & reasoning** - AI fallback + prompt design  
✅ **Error handling** - Graceful fallbacks and error responses  
✅ **ES6 modules** - Modern JavaScript syntax  

## Future Enhancements

- Integration with OpenAI GPT models for more sophisticated responses
- Database integration for storing generated categories and proposals
- User authentication and personalization
- Advanced sustainability scoring algorithms
- Product image analysis for automatic categorization
```

This documentation provides a comprehensive overview of your project with clear structure, API examples, setup instructions, and testing guidelines. You can copy this content to replace your existing README.md file.