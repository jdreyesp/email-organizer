# Email Organizer - Troubleshooting Guide

## Problem: Gmail MCP Tools Not Accessible

**Status:** This scheduled task ran but couldn't access Gmail tools.

## Quick Fix Checklist:

### 1. Verify Gmail Connector
- [ ] Go to claude.ai → Settings → Connectors
- [ ] Find "Gmail" in the list
- [ ] Check status - should show "Connected"
- [ ] Click "Connected" to verify full authorization
- [ ] Ensure permissions include "Manage emails" or "Full access"

### 2. Check Authorization Scopes
Gmail MCP needs these OAuth scopes:
- `https://www.googleapis.com/auth/gmail.modify` - to manage emails
- `https://www.googleapis.com/auth/gmail.readonly` - at minimum

If your Gmail connection only has read access, you may need to:
1. Disconnect and reconnect the Gmail connector
2. Grant full permissions when prompted

### 3. Verify API Key (if using the Node.js script)
The `.env` file needs a real API key:
```bash
# Current (doesn't work):
ANTHROPIC_API_KEY=your-api-key-here

# Should be:
ANTHROPIC_API_KEY=sk-ant-v0-... (your real API key)
```

Get your API key from: https://console.anthropic.com/account/keys

### 4. Test Gmail Connectivity
Once verified, the routine should:
1. ✅ Connect to Gmail via MCP
2. ✅ List unread emails from last 24h
3. ✅ Classify them per CLAUDE.md rules
4. ✅ Apply actions (keep/archive/delete/tag)
5. ✅ Report results

## If It Still Doesn't Work:

### Option A: Use Claude Directly (Recommended)
Instead of using the Node.js script, set up the routine to use Claude Code directly:

1. Create a new Routine in claude.ai
2. Set instructions to the content of CLAUDE.md
3. Tell Claude: "Process my unread emails from the last 24 hours using Gmail MCP"
4. Enable Gmail connector when prompted
5. Claude will handle everything directly

### Option B: Check Session Logs
Run this to see detailed error logs:
```bash
cat routine_logs.jsonl | tail -5
```

### Option C: Manual Processing
You can also manually organize your emails:
```bash
# This would fetch emails if Gmail MCP works:
# Using the Gmail web interface to manually organize based on CLAUDE.md rules
```

## Why This Happened:

The original `email-organizer-routine.js` tries to call the Anthropic API with an external API key. This design has issues:

1. ❌ Requires API key management
2. ❌ Spawns a separate Claude instance
3. ❌ Doesn't work with placeholder keys
4. ❌ Unnecessary complexity

## Recommended Solution:

**Use Claude Code Routines directly** (no Node.js script needed):
1. Create routine with CLAUDE.md as instructions
2. Enable Gmail connector
3. Claude handles everything via native MCP

This is simpler, more reliable, and requires no API key setup.

## Support

If issues persist:
1. Check claude.ai Settings → Connectors for Gmail status
2. Review routine execution logs
3. Verify Gmail account hasn't revoked permissions
4. Try disconnecting and reconnecting Gmail connector
