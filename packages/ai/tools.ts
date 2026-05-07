export const TOOLS = [
  {
    type: "function",
    function: {
      name: "get_current_time",
      description: "Get the current time and date",
      parameters: {
        type: "object",
        properties: {
          timezone: {
            type: "string",
            description: "Optional timezone string, e.g. 'America/New_York'"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_weather",
      description: "Get the current weather for a location",
      parameters: {
        type: "object",
        properties: {
          location: {
            type: "string",
            description: "The city and state, e.g. San Francisco, CA"
          }
        },
        required: ["location"]
      }
    }
  }
];
