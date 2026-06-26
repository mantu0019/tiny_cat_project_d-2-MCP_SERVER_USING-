import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

let client:Client;


export const getMcpServer =async()=>{

      const transport = new StdioClientTransport({
        command:"npx",
        args:["tsx","../mcp_server/src/index.ts"]
      })

      client = new Client({
        name:"tiny-cat-client",
        version:"1.0.0"
      });

await client.connect(transport);
return client

}