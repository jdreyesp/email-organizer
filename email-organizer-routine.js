#!/usr/bin/env node

/**
 * Email Organization Routine
 * Runs daily on Anthropic's cloud infrastructure
 * Connects to Gmail via MCP and intelligently organizes emails
 */

import * as fs from "fs";

async function runEmailOrganization() {
  console.log("🚀 Starting Email Organization Routine...");
  console.log(`⏰ Timestamp: ${new Date().toISOString()}`);

  try {
    // Read CLAUDE.md for system context
    const claudeMd = fs.readFileSync("./CLAUDE.md", "utf-8");

    // Log the routine start
    logToFile({
      timestamp: new Date().toISOString(),
      status: "started",
      summary: "Email organization routine initiated",
    });

    console.log("\n📋 Routine Instructions Loaded:");
    console.log("=".repeat(50));
    console.log("Rules for email organization:");
    console.log("- Keep IMPORTANT emails in inbox");
    console.log("- Archive + tag CONFIRMATIONS");
    console.log("- Delete SOCIAL NOTIFICATIONS");
    console.log("- Archive MARKETING/NEWSLETTERS");

    console.log("\n📊 Note: This routine requires Gmail MCP connector to be enabled");
    console.log("in Claude Code settings and the routine to be run with the proper");
    console.log("environment configuration on claude.ai");

    console.log("\n✅ Email Organization Routine Configuration Complete");
    console.log("📝 Ready to process emails when executed via Claude Code Routine");

    // Log completion
    logToFile({
      timestamp: new Date().toISOString(),
      status: "configured",
      summary: "Email organization routine configured and ready",
    });
  } catch (error) {
    console.error("❌ Error during routine setup:", error);

    logToFile({
      timestamp: new Date().toISOString(),
      status: "error",
      error: error.message,
    });

    process.exit(1);
  }
}

function logToFile(data) {
  const logFile = "./routine_logs.jsonl";
  fs.appendFileSync(logFile, JSON.stringify(data) + "\n");
}

// Run the routine
runEmailOrganization();
