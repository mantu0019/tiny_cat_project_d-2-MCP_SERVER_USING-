import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getAllTheCat, rcommendCatTool } from "./tool/recommendCat.tool.ts";

// Create server instance

const server = new McpServer({
  name: "tiny_cat",
  version: "1.0.0",
});

server.registerTool(
  "recommend_cat",
  {
    title: "recommend_cat",
    description: "recommend the best breed cat according to input",
    inputSchema: {
      apartmentFriendly: z.boolean(),
      kidFriendly: z.boolean(),
    },
  },
  async ({ apartmentFriendly, kidFriendly }) => {
    const result = await rcommendCatTool(apartmentFriendly, kidFriendly);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result),
        },
      ],
    };
  },
);

server.registerTool(
  "get_all_cat",
  {
    title: "all cats",
    description: "fetched the all cats",
  },

  async () => {
    const result = await getAllTheCat();
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result),
        },
      ],
    };
  },
);

const transporter = new StdioServerTransport();

await server.connect(transporter);

console.error("tarnporter is working.....");
