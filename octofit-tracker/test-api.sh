#!/bin/bash
# Test script for OctoFit Tracker API endpoints

API_URL="${CODESPACE_NAME:+https://$CODESPACE_NAME-8000.app.github.dev}"
API_URL="${API_URL:-http://localhost:8000}"

echo "🧪 Testing OctoFit Tracker API"
echo "📍 API URL: $API_URL"
echo ""

# Test health endpoint
echo "1️⃣  Testing /api/health endpoint:"
curl -s "$API_URL/api/health" | jq '.' 2>/dev/null || echo "Error: Could not connect to API"
echo ""

# Test get users endpoint
echo "2️⃣  Testing /api/users endpoint:"
curl -s "$API_URL/api/users" | jq '.' 2>/dev/null || echo "Error: Could not fetch users"
echo ""

# Test get activities endpoint
echo "3️⃣  Testing /api/activities endpoint:"
curl -s "$API_URL/api/activities" | jq '.' 2>/dev/null || echo "Error: Could not fetch activities"
echo ""

echo "✅ API endpoint tests complete!"
