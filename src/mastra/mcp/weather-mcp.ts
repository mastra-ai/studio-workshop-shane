import { MCPServer } from "@mastra/mcp";

import { weatherAgent } from "../agents/weather-agent";
import { weatherTool } from "../tools/weather-tool";
import { weatherWorkflow } from "../workflows/weather-workflow";

export const weatherMcpServer = new MCPServer({
  id: "weather-mcp-server",
  name: "Weather MCP Server",
  version: "1.0.0",
  agents: { weatherAgent },
  tools: { weatherTool },
  workflows: { weatherWorkflow },
});
