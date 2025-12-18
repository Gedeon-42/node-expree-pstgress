// src/config/swagger.ts
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import { config } from './index';

// Define the Swagger options
const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
      description: 'API documentation for your Express TypeScript application',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}${config.prefix}`,
        description: 'Development Server',
      },
      {
        url: `${config.prefix}`,
        description: 'API Base Path',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT Bearer token **_only_**',
        },
        apiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
          description: 'Enter your API key',
        },
      },
      schemas: {
        // Common schemas can be defined here
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
            },
            error: {
              type: 'string',
              description: 'Error type',
            },
            statusCode: {
              type: 'integer',
              description: 'HTTP status code',
            },
          },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
            },
            data: {
              type: 'object',
              description: 'Response data',
            },
          },
        },
        Login: {
          type: 'object',
          properties: {
            email: { type: 'string', format: 'email', example: 'user@example.com' },
            password: { type: 'string', example: 'P@ssw0rd' },
          },
          required: ['email', 'password'],
        },
        Register: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Patrick' },
            email: { type: 'string', format: 'email', example: 'patrick@example.com' },
            password: { type: 'string', example: 'Umwizerwa@123456' },
            gender: { type: 'string', example: 'male' },
            role: { type: 'string', example: 'student' },
            isActive: { type: 'boolean', example: true },
          },
          required: ['name', 'email', 'password','gender','role'],
        },
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token is missing or invalid',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                message: 'Unauthorized access',
                error: 'Unauthorized',
                statusCode: 401,
              },
            },
          },
        },
        NotFoundError: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                message: 'Resource not found',
                error: 'Not Found',
                statusCode: 404,
              },
            },
          },
        },
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                message: 'Invalid input data',
                error: 'Bad Request',
                statusCode: 400,
              },
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication and authorization endpoints',
      },
      {
        name: 'Users',
        description: 'User management endpoints',
      },
      // Add more tags as needed
    ],
  },
  // Update these paths to match your project structure
  apis: [
    // TypeScript files (for development)
    './src/routes/**/*.ts',
    './src/controllers/**/*.ts',
    './src/models/**/*.ts',
    './src/middlewares/**/*.ts',
    
    // JavaScript files (for production build)
    './dist/routes/**/*.js',
    './dist/controllers/**/*.js',
    './dist/models/**/*.js',
  ],
};

// Generate Swagger specification
const swaggerSpec = swaggerJsdoc(swaggerOptions);

/**
 * Setup Swagger documentation
 * @param app - Express application instance
 * @param port - Server port number
 * @return void
 */

export function swaggerDocs(app: Express, port: number): void {
  // Serve Swagger UI
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customSiteTitle: 'API Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
    swaggerOptions: {
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      persistAuthorization: true,
      displayOperationId: true,
    },
  }));

  // Serve Swagger JSON specification
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  console.log(`📚 Swagger documentation is available at http://localhost:${port}/api-docs`);
}

// Export swaggerSpec if you need to use it elsewhere
export { swaggerSpec };