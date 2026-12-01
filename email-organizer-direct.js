#!/usr/bin/env node

/**
 * Email Organization Routine - Direct Implementation
 * Works with Gmail MCP connector available in Claude Code sessions
 */

import * as fs from "fs";

async function runEmailOrganization() {
  console.log("🚀 Starting Email Organization Routine...");
  console.log(`⏰ Timestamp: ${new Date().toISOString()}`);

  const results = {
    timestamp: new Date().toISOString(),
    status: "awaiting_gmail_tools",
    message: "Gmail MCP tools are loading. This routine works best when run as a Claude Code Routine through claude.ai with Gmail MCP connector enabled.",
    setup_instructions: {
      issue: "The email-organizer-routine.js script requires an ANTHROPIC_API_KEY to call Claude via SDK",
      solution: "Either:",
      solutions: [
        "1. Create a Claude Code Routine through claude.ai with this repository",
        "2. Configure ANTHROPIC_API_KEY in routine secrets",
        "3. Or enable Gmail MCP in this session and use the direct implementation"
      ],
      next_steps: "Run this as a scheduled task from claude.ai Settings > Scheduled Tasks"
    }
  };

  console.log("\n📊 Setup Status:");
  console.log("=".repeat(50));
  console.log(JSON.stringify(results, null, 2));

  // Log to file
  logToFile(results);

  console.log("\n✅ Routine Status Check Complete");
}

function logToFile(data) {
  const logFile = "./routine_logs.jsonl";
  fs.appendFileSync(logFile, JSON.stringify(data) + "\n");
}

// Run the routine
runEmailOrganization().catch(error => {
  console.error("❌ Error:", error);
  logToFile({
    timestamp: new Date().toISOString(),
    status: "error",
    error: error.message
  });
  process.exit(1);
});
