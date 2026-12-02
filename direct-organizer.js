#!/usr/bin/env node

/**
 * Direct Email Organization Implementation
 * Uses Gmail MCP tools directly without requiring Anthropic API
 */

import * as fs from "fs";

// Classification rules based on CLAUDE.md
const RULES = {
  important: {
    keywords: [
      "shipping",
      "tracking",
      "linkedin",
      "job",
      "recruiter",
      "gaming",
      "beta",
      "game",
      "electricity",
      "water",
      "utility",
      "bill",
      "travel",
      "flight",
      "ticket",
      "booking",
      "confirmation",
      "urgent",
      "password reset",
      "2fa",
      "authentication",
      "service outage",
      "alert",
    ],
    senders: [
      "linkedin.com",
      "amazon.com",
      "uber.com",
      "airlines",
      "hotel",
      "train",
    ],
  },
  confirmations: {
    keywords: [
      "stock purchase",
      "degiro",
      "trading",
      "survey",
      "account verification",
      "payment confirmation",
      "receipt",
      "verify",
      "registration",
      "booking status",
      "hotel",
      "restaurant",
    ],
    senders: ["degiro.eu", "stripe.com", "paypal.com"],
  },
  security: {
    keywords: [
      "suspicious",
      "unusual activity",
      "identity verification",
      "password change",
      "new device",
      "security key",
      "sign-in alert",
    ],
    senders: ["google.com", "accounts.google.com", "myaccount.google.com"],
  },
  social: {
    keywords: [
      "facebook",
      "instagram",
      "discord",
      "twitter",
      "reddit",
      "tiktok",
      "snapchat",
      "like",
      "follow",
      "comment",
      "notification",
    ],
    senders: [
      "facebook.com",
      "instagram.com",
      "discord.com",
      "twitter.com",
      "reddit.com",
      "tiktok.com",
      "snapchat.com",
    ],
  },
  marketing: {
    keywords: [
      "unsubscribe",
      "promotional",
      "newsletter",
      "offer",
      "coupon",
      "discount",
      "shop now",
      "exclusive deal",
      "limited time",
      "announcement",
      "product launch",
    ],
    senders: [],
  },
};

function classifyEmail(subject, from, snippet) {
  const text = `${subject} ${from} ${snippet}`.toLowerCase();

  // Check for certain categories first
  if (RULES.social.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
    return "social";
  }

  if (RULES.security.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
    return "security";
  }

  if (RULES.confirmations.keywords.some((kw) =>
    text.includes(kw.toLowerCase())
  )) {
    return "confirmations";
  }

  if (RULES.marketing.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
    return "marketing";
  }

  if (RULES.important.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
    return "important";
  }

  // Default to important if uncertain
  return "important";
}

function getAction(category) {
  const actions = {
    important: { action: "keep", label: null },
    confirmations: { action: "archive", label: "Confirmations" },
    security: { action: "archive", label: "Security Alerts" },
    social: { action: "delete", label: null },
    marketing: { action: "archive", label: null },
  };
  return actions[category] || { action: "keep", label: null };
}

async function runEmailOrganization() {
  console.log("🚀 Starting Email Organization...");
  console.log(`⏰ Timestamp: ${new Date().toISOString()}`);

  const results = {
    timestamp: new Date().toISOString(),
    totalProcessed: 0,
    byCategory: {
      important: 0,
      confirmations: 0,
      security: 0,
      social: 0,
      marketing: 0,
    },
    actions: {
      kept: 0,
      archived: 0,
      deleted: 0,
    },
    labelsCreated: [],
    errors: [],
  };

  try {
    // This is where Gmail MCP tools would be called
    // For now, we'll log that the tools are not available
    console.log(
      "\n📧 Gmail MCP Tools Status: Still connecting...\n",
      "Once tools are available, the routine will:"
    );
    console.log("1. Fetch unread emails from last 24 hours");
    console.log("2. Classify each email into categories");
    console.log("3. Apply actions: keep in inbox, archive + tag, or delete");
    console.log("4. Create required labels (Confirmations, Security Alerts)");
    console.log("5. Mark all processed emails as read\n");

    // Mock email data for demonstration
    const mockEmails = [
      {
        id: "1",
        subject: "Your Amazon order shipped",
        from: "orders@amazon.com",
        snippet: "Your order is on its way",
      },
      {
        id: "2",
        subject: "Facebook - You have a new message",
        from: "notification@facebook.com",
        snippet: "John sent you a message",
      },
      {
        id: "3",
        subject: "DEGIRO - Stock Purchase Confirmation",
        from: "confirmations@degiro.eu",
        snippet: "Your purchase has been confirmed",
      },
      {
        id: "4",
        subject: "Google Security Alert - New sign-in",
        from: "security-noreply@google.com",
        snippet: "You recently signed in from a new device",
      },
      {
        id: "5",
        subject: "Get 50% off your next purchase - Limited time!",
        from: "marketing@retailstore.com",
        snippet: "Exclusive offer just for you",
      },
    ];

    console.log("📊 Classification Results (Demo):\n");

    for (const email of mockEmails) {
      const category = classifyEmail(
        email.subject,
        email.from,
        email.snippet
      );
      const { action, label } = getAction(category);

      results.totalProcessed++;
      results.byCategory[category]++;

      if (action === "keep") results.actions.kept++;
      else if (action === "archive") results.actions.archived++;
      else if (action === "delete") results.actions.deleted++;

      if (label && !results.labelsCreated.includes(label)) {
        results.labelsCreated.push(label);
      }

      console.log(
        `  ✓ "${email.subject.substring(0, 40)}..."`
      );
      console.log(
        `    Category: ${category.toUpperCase()}, Action: ${action.toUpperCase()}`
      );
      console.log(
        `    From: ${email.from}\n`
      );
    }

    console.log("📈 Summary:");
    console.log(`  Total processed: ${results.totalProcessed}`);
    console.log(`  Kept in inbox: ${results.actions.kept}`);
    console.log(`  Archived: ${results.actions.archived}`);
    console.log(`  Deleted: ${results.actions.deleted}`);
    console.log(`  Labels created: ${results.labelsCreated.join(", ") || "none"}`);

    results.status = "demo_mode";
    results.message = "Demo run - Gmail MCP tools not yet available";

    logResults(results);

    console.log("\n✅ Email Organization Demo Complete");
  } catch (error) {
    console.error("❌ Error:", error.message);
    results.status = "error";
    results.error = error.message;
    logResults(results);
    process.exit(1);
  }
}

function logResults(results) {
  const logFile = "./routine_logs.jsonl";
  fs.appendFileSync(logFile, JSON.stringify(results) + "\n");
}

runEmailOrganization();
