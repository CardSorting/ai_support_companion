# OpenRouter Go Server

A Go server implementation that provides a REST API interface to the OpenRouter API, following SOLID principles and Go best practices.

## Features

- Chat completions endpoint with streaming support
- Graceful shutdown handling
- Middleware for logging and panic recovery
- Error handling with custom error types
- Configuration through environment variables
- Health check endpoint

## Project Structure

```
go-openrouter-server/
├── cmd/
│   └── server/
│       └── main.go           # Server entry point
├── internal/
│   ├── config/
│   │   └── config.go         # Configuration management
│   ├── openrouter/
│   │   ├── client.go         # OpenRouter API client
│   │   ├── models.go         # Data models
│   │   └── errors.go         # Custom error types
│   └── server/
│       ├── handlers.go       # HTTP handlers
│       └── server.go         # Server setup and routing
└── README.md
```

## Prerequisites

- Go 1.16 or higher
- OpenRouter API key

## Environment Variables

The server can be configured using environment variables either through a `.env` file in the project root or by setting them directly in your environment.

Create a `.env` file in the project root:
```env
OPENROUTER_API_KEY=your_api_key
SERVER_PORT=8080        # Optional, default: 8080
SERVER_HOST=localhost   # Optional, default: localhost
```

Available configuration options:
- `OPENROUTER_API_KEY` (required): Your OpenRouter API key
- `SERVER_PORT` (optional): Port to run the server on (default: "8080")
- `SERVER_HOST` (optional): Host to run the server on (default: "localhost")

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   go mod tidy
   ```
3. Create a `.env` file in the project root with your OpenRouter API key

## Running the Server

Run the server:
   ```bash
   go run cmd/server/main.go
   ```

## API Endpoints

### Health Check
```
GET /health
```
Returns the server's health status.

### Companions

#### Create Companion
```
POST /api/v1/companions
```
Create a new AI companion.

Example request body:
```json
{
  "name": "Creative Writer",
  "personality_traits": ["creative", "imaginative", "detailed"],
  "model": "sophosympatheia/rogue-rose-103b-v0.2:free",
  "instructions": "You are a creative writing assistant who helps users develop stories and characters.",
  "description": "A companion focused on creative writing and storytelling"
}
```

#### List Companions
```
GET /api/v1/companions
```
Retrieve all available companions.

#### Get Companion
```
GET /api/v1/companions/{id}
```
Retrieve a specific companion by ID.

#### Update Companion
```
PUT /api/v1/companions/{id}
```
Update an existing companion.

Example request body:
```json
{
  "name": "Creative Writer",
  "personality_traits": ["creative", "imaginative", "detailed", "encouraging"],
  "model": "sophosympatheia/rogue-rose-103b-v0.2:free",
  "instructions": "You are a creative writing assistant who helps users develop stories and characters.",
  "description": "A companion focused on creative writing and storytelling"
}
```

#### Delete Companion
```
DELETE /api/v1/companions/{id}
```
Delete a companion.

### Chat Completions

#### Regular Chat Completion
```
POST /api/v1/chat/completions
```
Send a chat completion request to the OpenRouter API.

Example request body:
```json
{
  "messages": [
    {
      "role": "user",
      "content": "What is the meaning of life?"
    }
  ],
  "model": "sophosympatheia/rogue-rose-103b-v0.2:free",  // Optional, this is the default model
  "stream": false
}
```

You can also use a companion by providing its ID as a query parameter:
```
POST /api/v1/chat/completions?companion_id=your-companion-id
```
When using a companion, the companion's model and instructions will be automatically applied to the request.

#### Streaming Chat Completion
```
POST /api/v1/chat/completions/stream
```
Send a streaming chat completion request to the OpenRouter API. Also supports companion_id query parameter.

## Error Handling

The server includes comprehensive error handling with custom error types:
- Invalid request errors (400)
- Authentication errors (401)
- API errors (various status codes)
- Internal server errors (500)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request
